const express = require('express');
const cors = require('cors');
const path = require('path');
const { Sequelize, DataTypes } = require('sequelize');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite',
  logging: false
});

const Category = sequelize.define("category", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  title: DataTypes.TEXT,
  image: DataTypes.TEXT,
});

const Product = sequelize.define("product", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  title: DataTypes.TEXT,
  price: DataTypes.INTEGER,
  discont_price: DataTypes.INTEGER,
  description: DataTypes.TEXT,
  image: DataTypes.TEXT,
  categoryId: DataTypes.INTEGER
});

Category.hasMany(Product);
Product.belongsTo(Category);

const app = express();
const PORT = 3333;

app.use(cors());
app.use(express.json());

app.use('/category_img', express.static(path.join(__dirname, 'public/category_img')));
app.use('/product_img', express.static(path.join(__dirname, 'public/product_img')));
app.use('/assets', express.static(path.join(__dirname, 'public/assets')));

app.get('/api/products/all', async (req, res) => {
  try {
    const products = await Product.findAll();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/categories/all', async (req, res) => {
  try {
    const categories = await Category.findAll();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/products/:id', async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ error: 'Товар не найден' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/categories/:id', async (req, res) => {
  try {
    const category = await Category.findByPk(req.params.id);
    if (category) {
      res.json(category);
    } else {
      res.status(404).json({ error: 'Категория не найдена' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/categories/:id/products', async (req, res) => {
  try {
    const products = await Product.findAll({
      where: { categoryId: req.params.id }
    });
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/products/all', async (req, res) => {
  try {
    const products = await Product.findAll();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/categories/all', async (req, res) => {
  try {
    const categories = await Category.findAll();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/products/:id', async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ error: 'Товар не найден' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/categories/:id', async (req, res) => {
  try {
    const category = await Category.findByPk(req.params.id);
    if (category) {
      res.json(category);
    } else {
      res.status(404).json({ error: 'Категория не найдена' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api', (req, res) => {
  res.json({
    message: 'Сервер работает',
    endpoints: {
      products: [
        '/api/products/all',
        '/api/products/:id'
      ],
      categories: [
        '/api/categories/all',
        '/api/categories/:id',
        '/api/categories/:id/products'
      ]
    }
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});

async function startServer() {
  try {
    await sequelize.sync({ force: true });
    
    // Убрано присваивание переменной categories
    await Category.bulkCreate([
      {
        id: 1,
        title: 'Садовый инвентарь',
        image: 'category_img/1.jpeg'
      },
      {
        id: 2,
        title: 'Средства защиты',
        image: 'category_img/2.jpeg'
      },
      {
        id: 3,
        title: 'Аксессуары и декор',
        image: 'category_img/3.jpeg'
      },
      {
        id: 4,
        title: 'Удобрения',
        image: 'category_img/4.jpeg'
      },
      {
        id: 5,
        title: 'Растения и семена',
        image: 'category_img/5.jpeg'
      }
    ]);
    
    // Убрано присваивание переменной products
    await Product.bulkCreate([
      {
        title: 'Роза плетистая красная',
        price: 1299,
        discont_price: 1099,
        image: 'product_img/1.jpeg',
        description: 'Красивая плетистая роза для украшения беседок и арок',
        categoryId: 5
      },
      {
        title: 'Домик для птиц из дерева',
        price: 899,
        discont_price: 749,
        image: 'product_img/2.jpeg',
        description: 'Экологичный деревянный домик для привлечения птиц в сад',
        categoryId: 3
      },
      {
        title: 'Горшок керамический для орхидей',
        price: 1599,
        discont_price: 1399,
        image: 'product_img/3.jpeg',
        description: 'Специальный горшок с отверстиями для выращивания орхидей',
        categoryId: 3
      },
      {
        title: 'Тюльпаны голландские (10 луковиц)',
        price: 799,
        discont_price: 649,
        image: 'product_img/4.jpeg',
        description: 'Набор луковиц тюльпанов разных сортов',
        categoryId: 5
      },
      {
        title: 'Домик для синиц с кормушкой',
        price: 1499,
        discont_price: 1299,
        image: 'product_img/5.jpeg',
        description: 'Двухэтажный домик для птиц с встроенной кормушкой',
        categoryId: 3
      },
      {
        title: 'Горшок подвесной для петуний',
        price: 699,
        discont_price: 599,
        image: 'product_img/6.jpeg',
        description: 'Подвесной горшок для ампельных растений и петуний',
        categoryId: 3
      },
      {
        title: 'Пионы древовидные',
        price: 2499,
        discont_price: 2199,
        image: 'product_img/7.jpeg',
        description: 'Саженцы древовидных пионов с крупными цветами',
        categoryId: 5
      },
      {
        title: 'Домик для скворцов с резьбой',
        price: 1899,
        discont_price: 1699,
        image: 'product_img/8.jpeg',
        description: 'Декоративный домик для птиц с ручной резьбой',
        categoryId: 3
      },
      {
        title: 'Горшок самополивающийся',
        price: 1299,
        discont_price: 1099,
        image: 'product_img/9.jpeg',
        description: 'Умный горшок с системой автополива на 2 недели',
        categoryId: 3
      },
      {
        title: 'Лаванда английская',
        price: 899,
        discont_price: 799,
        image: 'product_img/10.jpeg',
        description: 'Ароматная лаванда для сада и изготовления саше',
        categoryId: 5
      },
      {
        title: 'Домик для воробьев семейный',
        price: 2199,
        discont_price: 1999,
        image: 'product_img/11.jpeg',
        description: 'Большой домик для нескольких семей птиц',
        categoryId: 3
      },
      {
        title: 'Горшок кашпо с подставкой',
        price: 1799,
        discont_price: 1599,
        image: 'product_img/12.jpeg',
        description: 'Набор из горшка и декоративной подставки',
        categoryId: 3
      },
      {
        title: 'Гортензия крупнолистная',
        price: 1899,
        discont_price: 1699,
        image: 'product_img/13.jpeg',
        description: 'Куст гортензии с крупными голубыми соцветиями',
        categoryId: 5
      },
      {
        title: 'Домик-скворечник расписной',
        price: 1599,
        discont_price: 1399,
        image: 'product_img/14.jpeg',
        description: 'Раскрашенный вручную домик для птиц в народном стиле',
        categoryId: 3
      },
      {
        title: 'Горшок для бонсай с поддоном',
        price: 2299,
        discont_price: 2099,
        image: 'product_img/15.jpeg',
        description: 'Керамический горшок для выращивания бонсай',
        categoryId: 3
      },
      {
        title: 'Лилии азиатские (5 луковиц)',
        price: 1199,
        discont_price: 999,
        image: 'product_img/16.jpeg',
        description: 'Яркие азиатские лилии разных цветов',
        categoryId: 5
      },
      {
        title: 'Домик для птиц с балкончиком',
        price: 1399,
        discont_price: 1199,
        image: 'product_img/17.jpeg',
        description: 'Домик с просторным балкончиком для кормления',
        categoryId: 3
      },
      {
        title: 'Горшок из ротанга для пальм',
        price: 1999,
        discont_price: 1799,
        image: 'product_img/18.jpeg',
        description: 'Стильный горшок из искусственного ротанга для крупных растений',
        categoryId: 3
      },
      {
        title: 'Клематис фиолетовый',
        price: 1699,
        discont_price: 1499,
        image: 'product_img/19.jpeg',
        description: 'Вьющееся растение с крупными фиолетовыми цветами',
        categoryId: 5
      },
      {
        title: 'Домик для птиц миниатюрный',
        price: 599,
        discont_price: 499,
        image: 'product_img/20.jpeg',
        description: 'Небольшой домик для маленьких птичек',
        categoryId: 3
      },
      {
        title: 'Горшок терракотовый набор 3шт',
        price: 1299,
        discont_price: 1099,
        image: 'product_img/21.jpeg',
        description: 'Набор из трех классических терракотовых горшков разного размера',
        categoryId: 3
      },
      {
        title: 'Сирень махровая белая',
        price: 2199,
        discont_price: 1999,
        image: 'product_img/22.jpeg',
        description: 'Куст сирени с ароматными махровыми цветами',
        categoryId: 5
      },
      {
        title: 'Домик для птиц с солнечной батареей',
        price: 2999,
        discont_price: 2699,
        image: 'product_img/23.jpeg',
        description: 'Современный домик с подсветкой на солнечной батарее',
        categoryId: 3
      },
      {
        title: 'Горшок для суккулентов набор',
        price: 899,
        discont_price: 799,
        image: 'product_img/24.jpeg',
        description: 'Набор из 6 маленьких горшков для суккулентов',
        categoryId: 3
      },
      {
        title: 'Хоста тенелюбивая',
        price: 999,
        discont_price: 899,
        image: 'product_img/25.jpeg',
        description: 'Декоративное растение с красивыми листьями для тенистых мест',
        categoryId: 5
      },
      {
        title: 'Домик для птиц "Сказочный терем"',
        price: 2499,
        discont_price: 2299,
        image: 'product_img/26.jpeg',
        description: 'Домик в виде сказочного терема с резными деталями',
        categoryId: 3
      },
      {
        title: 'Горшок-вазон для сада большой',
        price: 3499,
        discont_price: 3199,
        image: 'product_img/27.jpeg',
        description: 'Большой уличный вазон для цветов и небольших деревьев',
        categoryId: 3
      }
    ]);
    
    app.listen(PORT, () => {
      console.log(`Сервер запущен на http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Ошибка запуска сервера:', error);
  }
}

startServer();

module.exports = app;