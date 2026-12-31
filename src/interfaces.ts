export interface NavItemInterface {
    content: string,
    route: string
}
export interface NavBarProps{
  
    items: Array<NavItemInterface>
    btn: string
    toggleTheme: () => void;
}
export interface BlogSection {
  title?: string; 
  image: string;
  content: string;
}
export  interface BlogItem {
  id: number;
  author: string;
  date: string;
  title: string;
  description: string;
  image?: string; 
  categories: string[];
  sections?: BlogSection[];
}