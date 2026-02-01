import MainCategory from "./mainCatogories";
import ProjectManager from "./Projects";

function Categorises() {
  let list = [];
  for (let i in MainCategory) {
    let filterCount = 0;
    if (i === "All") {
      filterCount = ProjectManager.length;
    } else if (i === "Featured") {
      filterCount = ProjectManager.filter((p) => p.featured).length;
    } else {
      filterCount = ProjectManager.filter(
        (p) => p.category === MainCategory[i].field,
      ).length;
    }
    list.push({
      id: MainCategory[i].field,
      name: MainCategory[i].field,
      icon: MainCategory[i].Icon,
      color: MainCategory[i].color,
      count: filterCount,
    });
  }
  return list;
}

const Categories = Categorises();
export default Categories;
