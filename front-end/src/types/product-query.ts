export type ProductSortOption = 
    |'newest'
    |'price-asc'
    |'price-desc'
    |'name-asc'
    |'name-desc';

export type ProductCatalogQuery = {
    category?: string;
    sort: ProductSortOption;
    search?: string;
    page: number;
    limit: number;
}