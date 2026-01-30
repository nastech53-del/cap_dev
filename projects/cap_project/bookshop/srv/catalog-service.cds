using my.capproject from '../db/schema';

service CatalogService {
  entity Products as projection on capproject.Products;
  entity Orders as projection on capproject.Orders;
  entity OrderItems as projection on capproject.OrderItems;
}