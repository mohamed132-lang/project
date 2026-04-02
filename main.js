
var products = [

    { "id": 1, "title": "iphone", "desc":"iphone smartphone","price":8000,"stock":10},
    { "id": 2, "title": "samsang", "desc": "samsang smartphone", "price": 2000, "stock": 2 },
    { "id": 3, "title": "Android", "desc": "Android smartphone", "price": 16000, "stock": 22 },
    { "id": 4, "title": "oppo", "desc": " oppo smartphone", "price": 12000, "stock": 25 },
    { "id": 5, "title": "huaweii", "desc": "huaweii smartphone", "price": 10000, "stock": 30 },
    { "id": 6, "title": "nokia", "desc": "nokia smartphone", "price": 14000, "stock": 40 },

]


var myApp = {
  data() {
    return {
      products: products,
      cart: [],
      meeting: false,
    };
  },
  methods: {
    addToCart(product) {
      var check = this.cart.some(function (item) {
        return item.product.id == product.id;
      });
      if (!check) {
        this.cart.push({
          product: product,
          quantity: 1,
        });
      } else {
        this.cart.find(function (item) {
          return item.product.id == product.id;
        }).quantity++;
      }
      product.stock--;
    },
    deleteCart(item){
      var indx = this.cart.findIndex(function (searchItem) {
        return searchItem.product.id == item.product.id;
      });
      
        this.cart.splice(indx,1)
        this.products.find(function(pro){
            return pro.id == item.product.id;

        }).stock += item.quantity;
    },
  },
};

Vue.createApp(myApp).mount("#app");
