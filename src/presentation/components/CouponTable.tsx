// Componente para mostrar la lista de cupones.
// Solo se ocupa de la presentación de los datos recibidos.

import { CouponEntity } from '../../domain/coupons/coupon.entity';

interface CouponTableProps {
  coupons: CouponEntity[];
}

export function CouponTable({ coupons }: CouponTableProps) {
  return (
    <table>
      <thead>
        <tr>
          <th>Código</th>
          <th>Descripción</th>
          <th>Descuento</th>
          <th>Expira</th>
        </tr>
      </thead>
      <tbody>
        {coupons.map((coupon) => (
          <tr key={coupon.id}>
            <td>{coupon.code}</td>
            <td>{coupon.description}</td>
            <td>{coupon.discountPercentage}%</td>
            <td>{coupon.expiresAt}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
