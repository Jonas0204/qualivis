import React, { type ReactNode, Suspense } from 'react';
import { LoadingOverlay } from '../shared/components/LoadingOverlay';
import { NotFoundPage } from './NotFoundPage';

const WidgetListPage = React.lazy(() => import('../features/dashboard/pages/WidgetListPage'));
const WidgetDetailPage = React.lazy(() => import('../features/dashboard/pages/WidgetDetailPage'));
const WidgetEditPage = React.lazy(() => import('../features/dashboard/pages/WidgetEditPage'));
const CreateWidgetPage = React.lazy(() => import('../features/dashboard/pages/CreateWidgetPage'));
const OrderListPage = React.lazy(() => import('../features/orders/pages/OrderListPage'));
const OrderDetailPage = React.lazy(() => import('../features/orders/pages/OrderDetailPage'));
const OrderEditPage = React.lazy(() => import('../features/orders/pages/OrderEditPage'));
const CreateOrderPage = React.lazy(() => import('../features/orders/pages/CreateOrderPage'));
const ProductListPage = React.lazy(() => import('../features/products/pages/ProductListPage'));
const ProductDetailPage = React.lazy(() => import('../features/products/pages/ProductDetailPage'));
const ProductEditPage = React.lazy(() => import('../features/products/pages/ProductEditPage'));
const CreateProductPage = React.lazy(() => import('../features/products/pages/CreateProductPage'));
const CustomerListPage = React.lazy(() => import('../features/customers/pages/CustomerListPage'));
const CustomerDetailPage = React.lazy(() => import('../features/customers/pages/CustomerDetailPage'));
const CreateCustomerPage = React.lazy(() => import('../features/customers/pages/CreateCustomerPage'));
const StockItemListPage = React.lazy(() => import('../features/inventory/pages/StockItemListPage'));
const StockItemDetailPage = React.lazy(() => import('../features/inventory/pages/StockItemDetailPage'));
const StockItemEditPage = React.lazy(() => import('../features/inventory/pages/StockItemEditPage'));
const WarehouseListPage = React.lazy(() => import('../features/warehouses/pages/WarehouseListPage'));
const WarehouseDetailPage = React.lazy(() => import('../features/warehouses/pages/WarehouseDetailPage'));
const CreateWarehousePage = React.lazy(() => import('../features/warehouses/pages/CreateWarehousePage'));
const ShipmentListPage = React.lazy(() => import('../features/shipping/pages/ShipmentListPage'));
const ShipmentDetailPage = React.lazy(() => import('../features/shipping/pages/ShipmentDetailPage'));
const ReturnRequestListPage = React.lazy(() => import('../features/returns/pages/ReturnRequestListPage'));
const ReturnRequestDetailPage = React.lazy(() => import('../features/returns/pages/ReturnRequestDetailPage'));
const CreateReturnRequestPage = React.lazy(() => import('../features/returns/pages/CreateReturnRequestPage'));
const ReturnRequestEditPage = React.lazy(() => import('../features/returns/pages/ReturnRequestEditPage'));
const InvoiceListPage = React.lazy(() => import('../features/invoices/pages/InvoiceListPage'));
const InvoiceDetailPage = React.lazy(() => import('../features/invoices/pages/InvoiceDetailPage'));
const CreateInvoicePage = React.lazy(() => import('../features/invoices/pages/CreateInvoicePage'));
const InvoiceEditPage = React.lazy(() => import('../features/invoices/pages/InvoiceEditPage'));
const PaymentListPage = React.lazy(() => import('../features/payments/pages/PaymentListPage'));
const PaymentDetailPage = React.lazy(() => import('../features/payments/pages/PaymentDetailPage'));
const SubscriptionListPage = React.lazy(() => import('../features/subscriptions/pages/SubscriptionListPage'));
const SubscriptionDetailPage = React.lazy(() => import('../features/subscriptions/pages/SubscriptionDetailPage'));
const SubscriptionEditPage = React.lazy(() => import('../features/subscriptions/pages/SubscriptionEditPage'));
const CreateSubscriptionPage = React.lazy(() => import('../features/subscriptions/pages/CreateSubscriptionPage'));
const PriceListListPage = React.lazy(() => import('../features/pricing/pages/PriceListListPage'));
const PriceListDetailPage = React.lazy(() => import('../features/pricing/pages/PriceListDetailPage'));
const PromotionListPage = React.lazy(() => import('../features/promotions/pages/PromotionListPage'));
const PromotionDetailPage = React.lazy(() => import('../features/promotions/pages/PromotionDetailPage'));
const PromotionEditPage = React.lazy(() => import('../features/promotions/pages/PromotionEditPage'));
const CategoryListPage = React.lazy(() => import('../features/catalog/pages/CategoryListPage'));
const CategoryDetailPage = React.lazy(() => import('../features/catalog/pages/CategoryDetailPage'));
const CategoryEditPage = React.lazy(() => import('../features/catalog/pages/CategoryEditPage'));
const CreateCategoryPage = React.lazy(() => import('../features/catalog/pages/CreateCategoryPage'));
const SupplierListPage = React.lazy(() => import('../features/suppliers/pages/SupplierListPage'));
const SupplierDetailPage = React.lazy(() => import('../features/suppliers/pages/SupplierDetailPage'));
const SupplierEditPage = React.lazy(() => import('../features/suppliers/pages/SupplierEditPage'));
const PurchaseOrderListPage = React.lazy(() => import('../features/purchasing/pages/PurchaseOrderListPage'));
const PurchaseOrderDetailPage = React.lazy(() => import('../features/purchasing/pages/PurchaseOrderDetailPage'));
const PurchaseOrderEditPage = React.lazy(() => import('../features/purchasing/pages/PurchaseOrderEditPage'));
const ReportListPage = React.lazy(() => import('../features/reports/pages/ReportListPage'));
const ReportDetailPage = React.lazy(() => import('../features/reports/pages/ReportDetailPage'));
const ReportEditPage = React.lazy(() => import('../features/reports/pages/ReportEditPage'));
const CreateReportPage = React.lazy(() => import('../features/reports/pages/CreateReportPage'));
const MetricListPage = React.lazy(() => import('../features/analytics/pages/MetricListPage'));
const MetricDetailPage = React.lazy(() => import('../features/analytics/pages/MetricDetailPage'));
const TicketListPage = React.lazy(() => import('../features/support/pages/TicketListPage'));
const TicketDetailPage = React.lazy(() => import('../features/support/pages/TicketDetailPage'));
const ConversationListPage = React.lazy(() => import('../features/messaging/pages/ConversationListPage'));
const ConversationDetailPage = React.lazy(() => import('../features/messaging/pages/ConversationDetailPage'));
const CreateConversationPage = React.lazy(() => import('../features/messaging/pages/CreateConversationPage'));
const ConversationEditPage = React.lazy(() => import('../features/messaging/pages/ConversationEditPage'));
const ReviewListPage = React.lazy(() => import('../features/reviews/pages/ReviewListPage'));
const ReviewDetailPage = React.lazy(() => import('../features/reviews/pages/ReviewDetailPage'));
const MemberListPage = React.lazy(() => import('../features/users/pages/MemberListPage'));
const MemberDetailPage = React.lazy(() => import('../features/users/pages/MemberDetailPage'));
const CreateMemberPage = React.lazy(() => import('../features/users/pages/CreateMemberPage'));
const MemberEditPage = React.lazy(() => import('../features/users/pages/MemberEditPage'));
const TeamListPage = React.lazy(() => import('../features/teams/pages/TeamListPage'));
const TeamDetailPage = React.lazy(() => import('../features/teams/pages/TeamDetailPage'));
const TeamEditPage = React.lazy(() => import('../features/teams/pages/TeamEditPage'));
const RoleListPage = React.lazy(() => import('../features/permissions/pages/RoleListPage'));
const RoleDetailPage = React.lazy(() => import('../features/permissions/pages/RoleDetailPage'));
const SettingListPage = React.lazy(() => import('../features/settings/pages/SettingListPage'));
const SettingDetailPage = React.lazy(() => import('../features/settings/pages/SettingDetailPage'));
const IntegrationListPage = React.lazy(() => import('../features/integrations/pages/IntegrationListPage'));
const IntegrationDetailPage = React.lazy(() => import('../features/integrations/pages/IntegrationDetailPage'));
const NotificationListPage = React.lazy(() => import('../features/notifications/pages/NotificationListPage'));
const NotificationDetailPage = React.lazy(() => import('../features/notifications/pages/NotificationDetailPage'));
const NotificationEditPage = React.lazy(() => import('../features/notifications/pages/NotificationEditPage'));
const CreateNotificationPage = React.lazy(() => import('../features/notifications/pages/CreateNotificationPage'));
const AuditEntryListPage = React.lazy(() => import('../features/audit/pages/AuditEntryListPage'));
const AuditEntryDetailPage = React.lazy(() => import('../features/audit/pages/AuditEntryDetailPage'));
const AuditEntryEditPage = React.lazy(() => import('../features/audit/pages/AuditEntryEditPage'));
const CreateAuditEntryPage = React.lazy(() => import('../features/audit/pages/CreateAuditEntryPage'));
const DocumentListPage = React.lazy(() => import('../features/files/pages/DocumentListPage'));
const DocumentDetailPage = React.lazy(() => import('../features/files/pages/DocumentDetailPage'));
const AppointmentListPage = React.lazy(() => import('../features/calendar/pages/AppointmentListPage'));
const AppointmentDetailPage = React.lazy(() => import('../features/calendar/pages/AppointmentDetailPage'));
const AppointmentEditPage = React.lazy(() => import('../features/calendar/pages/AppointmentEditPage'));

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
    case '/dashboard/edit':
      page = <WidgetEditPage />;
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
    case '/orders/edit':
      page = <OrderEditPage />;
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
    case '/products/new':
      page = <CreateProductPage />;
      break;
    case '/customers':
      page = <CustomerListPage />;
      break;
    case '/customers/detail':
      page = <CustomerDetailPage />;
      break;
    case '/customers/new':
      page = <CreateCustomerPage />;
      break;
    case '/inventory':
      page = <StockItemListPage />;
      break;
    case '/inventory/detail':
      page = <StockItemDetailPage />;
      break;
    case '/inventory/edit':
      page = <StockItemEditPage />;
      break;
    case '/warehouses':
      page = <WarehouseListPage />;
      break;
    case '/warehouses/detail':
      page = <WarehouseDetailPage />;
      break;
    case '/warehouses/new':
      page = <CreateWarehousePage />;
      break;
    case '/shipping':
      page = <ShipmentListPage />;
      break;
    case '/shipping/detail':
      page = <ShipmentDetailPage />;
      break;
    case '/returns':
      page = <ReturnRequestListPage />;
      break;
    case '/returns/detail':
      page = <ReturnRequestDetailPage />;
      break;
    case '/returns/new':
      page = <CreateReturnRequestPage />;
      break;
    case '/returns/edit':
      page = <ReturnRequestEditPage />;
      break;
    case '/invoices':
      page = <InvoiceListPage />;
      break;
    case '/invoices/detail':
      page = <InvoiceDetailPage />;
      break;
    case '/invoices/new':
      page = <CreateInvoicePage />;
      break;
    case '/invoices/edit':
      page = <InvoiceEditPage />;
      break;
    case '/payments':
      page = <PaymentListPage />;
      break;
    case '/payments/detail':
      page = <PaymentDetailPage />;
      break;
    case '/subscriptions':
      page = <SubscriptionListPage />;
      break;
    case '/subscriptions/detail':
      page = <SubscriptionDetailPage />;
      break;
    case '/subscriptions/edit':
      page = <SubscriptionEditPage />;
      break;
    case '/subscriptions/new':
      page = <CreateSubscriptionPage />;
      break;
    case '/pricing':
      page = <PriceListListPage />;
      break;
    case '/pricing/detail':
      page = <PriceListDetailPage />;
      break;
    case '/promotions':
      page = <PromotionListPage />;
      break;
    case '/promotions/detail':
      page = <PromotionDetailPage />;
      break;
    case '/promotions/edit':
      page = <PromotionEditPage />;
      break;
    case '/catalog':
      page = <CategoryListPage />;
      break;
    case '/catalog/detail':
      page = <CategoryDetailPage />;
      break;
    case '/catalog/edit':
      page = <CategoryEditPage />;
      break;
    case '/catalog/new':
      page = <CreateCategoryPage />;
      break;
    case '/suppliers':
      page = <SupplierListPage />;
      break;
    case '/suppliers/detail':
      page = <SupplierDetailPage />;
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
    case '/reports':
      page = <ReportListPage />;
      break;
    case '/reports/detail':
      page = <ReportDetailPage />;
      break;
    case '/reports/edit':
      page = <ReportEditPage />;
      break;
    case '/reports/new':
      page = <CreateReportPage />;
      break;
    case '/analytics':
      page = <MetricListPage />;
      break;
    case '/analytics/detail':
      page = <MetricDetailPage />;
      break;
    case '/support':
      page = <TicketListPage />;
      break;
    case '/support/detail':
      page = <TicketDetailPage />;
      break;
    case '/messaging':
      page = <ConversationListPage />;
      break;
    case '/messaging/detail':
      page = <ConversationDetailPage />;
      break;
    case '/messaging/new':
      page = <CreateConversationPage />;
      break;
    case '/messaging/edit':
      page = <ConversationEditPage />;
      break;
    case '/reviews':
      page = <ReviewListPage />;
      break;
    case '/reviews/detail':
      page = <ReviewDetailPage />;
      break;
    case '/users':
      page = <MemberListPage />;
      break;
    case '/users/detail':
      page = <MemberDetailPage />;
      break;
    case '/users/new':
      page = <CreateMemberPage />;
      break;
    case '/users/edit':
      page = <MemberEditPage />;
      break;
    case '/teams':
      page = <TeamListPage />;
      break;
    case '/teams/detail':
      page = <TeamDetailPage />;
      break;
    case '/teams/edit':
      page = <TeamEditPage />;
      break;
    case '/permissions':
      page = <RoleListPage />;
      break;
    case '/permissions/detail':
      page = <RoleDetailPage />;
      break;
    case '/settings':
      page = <SettingListPage />;
      break;
    case '/settings/detail':
      page = <SettingDetailPage />;
      break;
    case '/integrations':
      page = <IntegrationListPage />;
      break;
    case '/integrations/detail':
      page = <IntegrationDetailPage />;
      break;
    case '/notifications':
      page = <NotificationListPage />;
      break;
    case '/notifications/detail':
      page = <NotificationDetailPage />;
      break;
    case '/notifications/edit':
      page = <NotificationEditPage />;
      break;
    case '/notifications/new':
      page = <CreateNotificationPage />;
      break;
    case '/audit':
      page = <AuditEntryListPage />;
      break;
    case '/audit/detail':
      page = <AuditEntryDetailPage />;
      break;
    case '/audit/edit':
      page = <AuditEntryEditPage />;
      break;
    case '/audit/new':
      page = <CreateAuditEntryPage />;
      break;
    case '/files':
      page = <DocumentListPage />;
      break;
    case '/files/detail':
      page = <DocumentDetailPage />;
      break;
    case '/calendar':
      page = <AppointmentListPage />;
      break;
    case '/calendar/detail':
      page = <AppointmentDetailPage />;
      break;
    case '/calendar/edit':
      page = <AppointmentEditPage />;
      break;
    default:
      page = <NotFoundPage />;
  }

  return <Suspense fallback={<LoadingOverlay />}>{page}</Suspense>;
}
