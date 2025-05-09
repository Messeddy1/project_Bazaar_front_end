import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./AuthSlice";
import { authApi } from "./Api/AuthApi";
import { userApi } from "./Api/UserApi";
import { categoryApi } from "./Api/Admin/CategoryApi";
import { productApi } from "./Api/Admin/ProductsApi";
import { wishlistApi } from "./Api/WIshlistApi";
import { reviewApi } from "./Api/ReviewsApi";
import { productImagesApi } from "./Api/Admin/ProductImagesApi";
import { cartlistApi } from "./Api/CartlistApi";
import { ordersApi } from "./Api/Admin/OrdersApi";
import { paymentApi } from "./Api/PaymentApi";
export const store = configureStore({
  reducer: {
    auth: authReducer,
    [authApi.reducerPath]: authApi.reducer,
    [userApi.reducerPath]: userApi.reducer,
    [categoryApi.reducerPath]: categoryApi.reducer,
    [productApi.reducerPath]: productApi.reducer,
    [reviewApi.reducerPath]: reviewApi.reducer,
    [wishlistApi.reducerPath]: wishlistApi.reducer,
    [productImagesApi.reducerPath]: productImagesApi.reducer,
    [cartlistApi.reducerPath]: cartlistApi.reducer,
    [ordersApi.reducerPath]: ordersApi.reducer,
    [paymentApi.reducerPath]: paymentApi.reducer,

  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      authApi.middleware,
      userApi.middleware,
      categoryApi.middleware,
      productApi.middleware,
      reviewApi.middleware,
      wishlistApi.middleware,
      productImagesApi.middleware,
      cartlistApi.middleware,
      ordersApi.middleware,
      paymentApi.middleware,
    ),
});
