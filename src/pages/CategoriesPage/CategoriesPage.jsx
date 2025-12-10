import BlockHeader from "../../components/BlockHeader/BlockHeader";
import styles from "./CategoriesPage.module.css";
import { useGetAllCategoriesQuery } from "../../store/api/categoryApi";
import { useNavigate } from "react-router";

const Categories = () => {
  const navigate = useNavigate();
  const { data: categories, isLoading, error } = useGetAllCategoriesQuery();

  const getImageUrl = (imgPath) => {
    if (!imgPath) {
      return "https://via.placeholder.com/400x300/CCCCCC/666666?text=Category";
    }
    
    if (imgPath.startsWith('http')) {
      return imgPath;
    }
    
    return `http://localhost:3333/${imgPath}`;
  };

  if (isLoading) {
    return <div className={styles.loadingContainer}>Загрузка категорий...</div>;
  }

  if (error) {
    return <div className={styles.errorContainer}>Ошибка загрузки категорий</div>;
  }

  return (
    <div className={styles.categories}>
      <BlockHeader title="All Categories" />

      <div className={styles.cards}>
        {categories?.map((category) => (
          <div
            key={category.id}
            className={styles.categorieCard}
            onClick={() => navigate(`/categories/${category.id}`)}
          >
            <div className={styles.img}>
              <img
                src={getImageUrl(category.image)}
                alt={category.title}
                loading="lazy"
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/300x200/CCCCCC/666666?text=Category";
                }}
              />
            </div>
            <div className={styles.title}>{category.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;