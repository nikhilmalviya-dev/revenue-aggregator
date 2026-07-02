import { formatNumber } from '../formatNumber';

const RevenueRow = ({ product, revenue }) => {
  return (
    <tr>
      <td>{product}</td>
      <td>{formatNumber(revenue)}</td>
    </tr>
  );
};

const RevenueTable = ({ products, total }) => {
  return (
    <table>
      <thead>
        <tr>
          <th>Product</th>
          <th>Total Revenue</th>
        </tr>
      </thead>
      <tbody>
        {products.map((item) => (
          <RevenueRow key={item.product} product={item.product} revenue={item.revenue} />
        ))}
      </tbody>
      <tfoot>
        <RevenueRow product="Total" revenue={total} />
      </tfoot>
    </table>
  );
};

export default RevenueTable;
