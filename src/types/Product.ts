export interface Category {
  id: number;
  name: string;
  image: string;
  creationAt: string;
  updatedAt: string;
}

export interface Product {
  id: number;           
  title: string;         
  price: number;       
  description: string;   
  categoryId: number;    
  category?: Category;   
  images: string[];      
  slug?: string;         
  creationAt?: string;   
  updatedAt?: string;    
}