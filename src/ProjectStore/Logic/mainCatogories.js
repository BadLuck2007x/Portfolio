import {
  Star,
  Code,
  Smartphone,
  Server,
  Terminal,
  LayoutGrid,
} from "lucide-react";

const MainCategory = {
  All: {
    field: "All",
    Icon: LayoutGrid,
    color: "accent",
  },
  Featured: {
    field: "Featured",
    Icon: Star,
    color: "accent",
  },
  Web: {
    field: "Web Development",
    Icon: Code,
    color: "accent",
  },
  Android: {
    field: "Android Development",
    Icon: Smartphone,
    color: "accent",
  },
  Backend: {
    field: "Backend Development",
    Icon: Server,
    color: "accent",
  },
  Terminal: {
    field: "Terminal Tools",
    Icon: Terminal,
    color: "accent",
  },
};
export default MainCategory;
