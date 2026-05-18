const BASE_URL = "https://fakestoreapi.com";

const [method, target, ...extraArgs] = process.argv.slice(2);

async function main() {
  if (!method || !target) {
    console.error(
      "Error: falta argumentos. Uso : npm run start <METODO> <target> [opciones]",
    );
    return;
  }
  try {
    if (method === "GET" && target === "products") {
      console.log("Consultando todos los productos...");
      const response = await fetch(`${BASE_URL}/products`);
      const data = await response.json();
      console.log("Lista de Productos:", data);
    } else if (method === "GET" && target.startsWith("products/")) {
      const productId = target.split("/")[1];
      console.log(`Consultando el producto con ID: ${productId}...`);

      const response = await fetch(`${BASE_URL}/products/${productId}`);
      const data = await response.json();
      console.log(`Producto: # ${productId}`, data);
    } // creamos un producto nuevo
    else if (method === "POST" && target === "products") {
      const [title, price, category] = extraArgs;
      if (!title || !price || !category) {
        console.error(
          "Error: Para crear un producto necesitas:  <title> <price> <category>",
        );
        return;
      }
      console.log(`Creando nuevo producto : "${title}"...`);

      const newProduct = {
        title,
        price: parseFloat(price),
        description: "Producto añadido desde post ",
        image: "https://i.pravatar.cc",
        category,
      };

      const response = await fetch(`${BASE_URL}/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProduct),
      });

      const data = await response.json();
      console.log("Producto creado exitosamente: ", data);
    } // DELETE elemento o producto
    else if (method === "DELETE" && target.startsWith("products/")) {
      const productId = target.split("/")[1];
      console.log(`🔄 Eliminando el producto con ID: ${productId}...`);

      const response = await fetch(`${BASE_URL}/products/${productId}`, {
        method: "DELETE",
      });
      const data = await response.json();
      console.log(`Respuesta de eliminacion: ${productId} `, data);
    } else {
      console.log("Comando no reconocido");
    }
  } catch (error) {
    console.error("Ocurrio un error al procesar la peticion:", error.message);
  }
}

main();
