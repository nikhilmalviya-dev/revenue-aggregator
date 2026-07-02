import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

const branch1 = [
  { product: 'Coffee Mug', revenue: 10 },
  { product: 'Notebook', revenue: 5 },
];
const branch2 = [
  { product: 'Coffee Mug', revenue: 15 },
  { product: 'Pen', revenue: 2 },
];
const branch3 = [{ product: 'Notebook', revenue: 7.5 }];

function mockFetchSuccess() {
  global.fetch = jest.fn((url) => {
    let data = [];
    if (url.includes('branch1')) data = branch1;
    else if (url.includes('branch2')) data = branch2;
    else if (url.includes('branch3')) data = branch3;

    return Promise.resolve({
      ok: true,
      json: () => Promise.resolve(data),
    });
  });
}

beforeEach(() => {
  mockFetchSuccess();
});

afterEach(() => {
  jest.restoreAllMocks();
});

function rowText(row) {
  return Array.from(row.cells).map((cell) => cell.textContent);
}

test('fetches all three branches', async () => {
  render(<App />);
  await screen.findByText('Notebook');

  expect(global.fetch).toHaveBeenCalledTimes(3);
  expect(global.fetch).toHaveBeenCalledWith('api/branch1.json');
  expect(global.fetch).toHaveBeenCalledWith('api/branch2.json');
  expect(global.fetch).toHaveBeenCalledWith('api/branch3.json');
});

test('merges branches, sums revenue per product, and sorts alphabetically', async () => {
  render(<App />);
  await screen.findByText('Notebook');

  const dataRows = screen.getAllByRole('row').slice(1, -1);
  // "Coffee Mug" (10) and "coffee mug" (15) are the same product -> 25
  // "Notebook" appears in branch1 (5) and branch3 (7.5) -> 12.50
  expect(dataRows.map(rowText)).toEqual([
    ['Coffee Mug', '25.00'],
    ['Notebook', '12.50'],
    ['Pen', '2.00'],
  ]);
});

test('shows the total revenue for all displayed products', async () => {
  render(<App />);
  await screen.findByText('Notebook');

  const footerRow = screen.getAllByRole('row').at(-1);
  expect(rowText(footerRow)).toEqual(['Total', '39.50']);
});

test('filters the table by product name, case-insensitively, and updates the total', async () => {
  render(<App />);
  await screen.findByText('Notebook');

  const input = screen.getByLabelText(/filter by product name/i);
  await userEvent.type(input, 'COFFEE');

  const dataRows = screen.getAllByRole('row').slice(1, -1);
  expect(dataRows.map(rowText)).toEqual([['Coffee Mug', '25.00']]);

  const footerRow = screen.getAllByRole('row').at(-1);
  expect(rowText(footerRow)).toEqual(['Total', '25.00']);
});

test('search input is associated with its label', () => {
  render(<App />);

  const input = screen.getByLabelText(/filter by product name/i);
  expect(input).toBeInTheDocument();
  expect(input.tagName).toBe('INPUT');
});

test('shows a loading indicator while the branch data is being fetched', async () => {
  const resolvers = [];
  global.fetch = jest.fn(
    () =>
      new Promise((resolve) => {
        resolvers.push(resolve);
      })
  );

  render(<App />);

  expect(screen.getByText(/loading revenue data/i)).toBeInTheDocument();
  expect(screen.queryByRole('table')).not.toBeInTheDocument();

  resolvers.forEach((resolve) => resolve({ ok: true, json: () => Promise.resolve(branch1) }));

  await screen.findByRole('table');
  expect(screen.queryByText(/loading revenue data/i)).not.toBeInTheDocument();
});
