import React, { type ReactNode, Suspense } from 'react';
import { LoadingOverlay } from '../shared/components/LoadingOverlay';
import { NotFoundPage } from './NotFoundPage';

const WidgetListPage = React.lazy(() => import('../features/dashboard/pages/WidgetListPage'));
const WidgetDetailPage = React.lazy(() => import('../features/dashboard/pages/WidgetDetailPage'));
const CreateWidgetPage = React.lazy(() => import('../features/dashboard/pages/CreateWidgetPage'));
const OrderListPage = React.lazy(() => import('../features/orders/pages/OrderListPage'));
const OrderDetailPage = React.lazy(() => import('../features/orders/pages/OrderDetailPage'));
const CreateOrderPage = React.lazy(() => import('../features/orders/pages/CreateOrderPage'));
const ProductListPage = React.lazy(() => import('../features/products/pages/ProductListPage'));
const ProductDetailPage = React.lazy(() => import('../features/products/pages/ProductDetailPage'));
const ProductEditPage = React.lazy(() => import('../features/products/pages/ProductEditPage'));
const CustomerListPage = React.lazy(() => import('../features/customers/pages/CustomerListPage'));
const CustomerDetailPage = React.lazy(() => import('../features/customers/pages/CustomerDetailPage'));
const CustomerEditPage = React.lazy(() => import('../features/customers/pages/CustomerEditPage'));
const StockItemListPage = React.lazy(() => import('../features/inventory/pages/StockItemListPage'));
const StockItemDetailPage = React.lazy(() => import('../features/inventory/pages/StockItemDetailPage'));
const ShipmentListPage = React.lazy(() => import('../features/shipping/pages/ShipmentListPage'));
const ShipmentDetailPage = React.lazy(() => import('../features/shipping/pages/ShipmentDetailPage'));
const InvoiceListPage = React.lazy(() => import('../features/invoices/pages/InvoiceListPage'));
const InvoiceDetailPage = React.lazy(() => import('../features/invoices/pages/InvoiceDetailPage'));
const PaymentListPage = React.lazy(() => import('../features/payments/pages/PaymentListPage'));
const PaymentDetailPage = React.lazy(() => import('../features/payments/pages/PaymentDetailPage'));
const PaymentEditPage = React.lazy(() => import('../features/payments/pages/PaymentEditPage'));
const CreatePaymentPage = React.lazy(() => import('../features/payments/pages/CreatePaymentPage'));
const SupplierListPage = React.lazy(() => import('../features/suppliers/pages/SupplierListPage'));
const SupplierDetailPage = React.lazy(() => import('../features/suppliers/pages/SupplierDetailPage'));
const CreateSupplierPage = React.lazy(() => import('../features/suppliers/pages/CreateSupplierPage'));
const SupplierEditPage = React.lazy(() => import('../features/suppliers/pages/SupplierEditPage'));
const PurchaseOrderListPage = React.lazy(() => import('../features/purchasing/pages/PurchaseOrderListPage'));
const PurchaseOrderDetailPage = React.lazy(() => import('../features/purchasing/pages/PurchaseOrderDetailPage'));
const PurchaseOrderEditPage = React.lazy(() => import('../features/purchasing/pages/PurchaseOrderEditPage'));
const CreatePurchaseOrderPage = React.lazy(() => import('../features/purchasing/pages/CreatePurchaseOrderPage'));
const MemberListPage = React.lazy(() => import('../features/users/pages/MemberListPage'));
const MemberDetailPage = React.lazy(() => import('../features/users/pages/MemberDetailPage'));
const MemberEditPage = React.lazy(() => import('../features/users/pages/MemberEditPage'));
const CreateMemberPage = React.lazy(() => import('../features/users/pages/CreateMemberPage'));
const DocumentListPage = React.lazy(() => import('../features/files/pages/DocumentListPage'));
const DocumentDetailPage = React.lazy(() => import('../features/files/pages/DocumentDetailPage'));

type AppRoutesProps = { path: string };

export function AppRoutes({ path }: AppRoutesProps) {
  let page: ReactNode;
  switch (path) {
    case '/dashboard':
      page = <WidgetListPage />;
      break;
    case '/dashboard/detail':
      page = <WidgetDetailPage />;
      break;
    case '/dashboard/new':
      page = <CreateWidgetPage />;
      break;
    case '/orders':
      page = <OrderListPage />;
      break;
    case '/orders/detail':
      page = <OrderDetailPage />;
      break;
    case '/orders/new':
      page = <CreateOrderPage />;
      break;
    case '/products':
      page = <ProductListPage />;
      break;
    case '/products/detail':
      page = <ProductDetailPage />;
      break;
    case '/products/edit':
      page = <ProductEditPage />;
      break;
    case '/customers':
      page = <CustomerListPage />;
      break;
    case '/customers/detail':
      page = <CustomerDetailPage />;
      break;
    case '/customers/edit':
      page = <CustomerEditPage />;
      break;
    case '/inventory':
      page = <StockItemListPage />;
      break;
    case '/inventory/detail':
      page = <StockItemDetailPage />;
      break;
    case '/shipping':
      page = <ShipmentListPage />;
      break;
    case '/shipping/detail':
      page = <ShipmentDetailPage />;
      break;
    case '/invoices':
      page = <InvoiceListPage />;
      break;
    case '/invoices/detail':
      page = <InvoiceDetailPage />;
      break;
    case '/payments':
      page = <PaymentListPage />;
      break;
    case '/payments/detail':
      page = <PaymentDetailPage />;
      break;
    case '/payments/edit':
      page = <PaymentEditPage />;
      break;
    case '/payments/new':
      page = <CreatePaymentPage />;
      break;
    case '/suppliers':
      page = <SupplierListPage />;
      break;
    case '/suppliers/detail':
      page = <SupplierDetailPage />;
      break;
    case '/suppliers/new':
      page = <CreateSupplierPage />;
      break;
    case '/suppliers/edit':
      page = <SupplierEditPage />;
      break;
    case '/purchasing':
      page = <PurchaseOrderListPage />;
      break;
    case '/purchasing/detail':
      page = <PurchaseOrderDetailPage />;
      break;
    case '/purchasing/edit':
      page = <PurchaseOrderEditPage />;
      break;
    case '/purchasing/new':
      page = <CreatePurchaseOrderPage />;
      break;
    case '/users':
      page = <MemberListPage />;
      break;
    case '/users/detail':
      page = <MemberDetailPage />;
      break;
    case '/users/edit':
      page = <MemberEditPage />;
      break;
    case '/users/new':
      page = <CreateMemberPage />;
      break;
    case '/files':
      page = <DocumentListPage />;
      break;
    case '/files/detail':
      page = <DocumentDetailPage />;
      break;
    default:
      page = <NotFoundPage />;
  }

  return <Suspense fallback={<LoadingOverlay />}>{page}</Suspense>;
}
