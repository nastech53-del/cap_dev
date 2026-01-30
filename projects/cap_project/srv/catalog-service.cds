using my.capproject from '../db/schema';

service CatalogService {
  entity Products as projection on capproject.Products;
}
