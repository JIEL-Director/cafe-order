// db/orm/models.ts — 오즈 카페의 표 셋을 Sequelize 모델로 (DAY52)
// db/cafe.sql(DAY43)로 만든 menus · orders · order_items에 맞춤
import { Sequelize, DataTypes } from 'sequelize';
import type {
  Model, InferAttributes, InferCreationAttributes, NonAttribute,
} from 'sequelize';
import { env } from './env.ts';

export const sequelize = new Sequelize(
  env('DB_NAME'),
  env('DB_USER'),
  env('DB_PASSWORD'),
  {
    host: env('DB_HOST'),
    port: Number(env('DB_PORT')),
    dialect: 'mysql',
    dialectOptions: {   // DB_SSL이 true면 TLS로(수업 db.ts)
      ssl: env('DB_SSL') === 'true'
        ? { minVersion: 'TLSv1.2', rejectUnauthorized: true }
        : undefined,
    },
    logging: false,   // 만든 SQL을 보려면 이 줄을 지움
  },
);

// 메뉴 하나 — menus 표의 한 행과 같은 모양
export interface MenuModel extends Model<
  InferAttributes<MenuModel>,          // 읽을 때의 모양 — 아래 칸 모두
  InferCreationAttributes<MenuModel>   // create에 주는 모양
> {
  id: number;
  name: string;
  price: number;
  category: string;              // 커피 · 음료 · 디저트
  description: string | null;    // 비워도 되는 열
}

// 주문 하나 — orders 표의 한 행과 같은 모양
export interface OrderModel extends Model<
  InferAttributes<OrderModel>,
  InferCreationAttributes<OrderModel>
> {
  id: number;
  total: number;
  created_at: Date;              // DATETIME 열
  OrderItems?: NonAttribute<OrderItemModel[]>;   // include로 함께 읽은 담긴 메뉴
}

// 주문에 담긴 메뉴 한 줄 — order_items 표의 한 행과 같은 모양
export interface OrderItemModel extends Model<
  InferAttributes<OrderItemModel>,
  InferCreationAttributes<OrderItemModel>
> {
  id: number;
  order_id: number;              // 외래키 — orders의 id
  menu_id: number;               // 외래키 — menus의 id
  Menu?: NonAttribute<MenuModel>;   // include로 함께 읽은 메뉴
}

// 메뉴 — menus 표
export const Menu = sequelize.define<MenuModel>('Menu', {
  id: { type: DataTypes.INTEGER, primaryKey: true },
  name: { type: DataTypes.STRING(50), allowNull: false, unique: true },
  price: { type: DataTypes.INTEGER, allowNull: false },
  category: { type: DataTypes.STRING(10), allowNull: false },
  description: DataTypes.STRING(100),
}, { tableName: 'menus', timestamps: false });

// 주문 — orders 표(번호는 cafe.sql처럼 직접 적은 id)
export const Order = sequelize.define<OrderModel>('Order', {
  id: { type: DataTypes.INTEGER, primaryKey: true },
  total: { type: DataTypes.INTEGER, allowNull: false },
  created_at: { type: DataTypes.DATE, allowNull: false },
}, { tableName: 'orders', timestamps: false });

// 주문에 담긴 메뉴 — order_items 표(id와 외래키 둘)
export const OrderItem = sequelize.define<OrderItemModel>('OrderItem', {
  id: { type: DataTypes.INTEGER, primaryKey: true },
  order_id: { type: DataTypes.INTEGER, allowNull: false },
  menu_id: { type: DataTypes.INTEGER, allowNull: false },
}, { tableName: 'order_items', timestamps: false });

// 주문 하나에 담긴 메뉴 여럿 — order_items.order_id → orders.id
Order.hasMany(OrderItem, { foreignKey: 'order_id' });
OrderItem.belongsTo(Order, { foreignKey: 'order_id' });
// 담긴 메뉴가 어느 메뉴인지 — order_items.menu_id → menus.id
OrderItem.belongsTo(Menu, { foreignKey: 'menu_id' });
