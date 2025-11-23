const loadingProductosContenedor = document.querySelector('.loading')
const productosContenedor = document.getElementById('products-container')
const carritoContenedor = document.querySelector('.carrito')

let carrito = []
let productos = []

let cargando_productos = false
let error_servidor = false

async function fetchProductos() {
    setLoadingProductos(true)

    try {
        const response_http = await fetch('https://dummyjson.com/products')
        const response = await response_http.json()
        setTimeout(() => {

            setProductos(response.products)

            setLoadingProductos(false)
        }, 2000)

    } catch (e) {
        setErrorServidor(true)
        return
    }

}
function setProductos(new_products) {
    productos = new_products
    renderProductos()
}

function loadingProductos() {
    if (cargando_productos) {
        loadingProductosContenedor.classList.remove('hidden')
    } else {
        loadingProductosContenedor.classList.add('hidden')
    }
}

function setLoadingProductos(new_loading_state) {
    cargando_productos = new_loading_state
    loadingProductos()
}

function renderErrorServidor() {
    if (!error_servidor) return
    productosContenedor.innerHTML = `<p class="error">Error de servidor. Intente nuevamente.</p>`
}

function setErrorServidor(new_error_state) {
    error_servidor = new_error_state
    renderErrorServidor()
}



function setCarrito(nuevoCarrito) {
    const productoEnCarrito = carrito.find(product => product.id === nuevoCarrito.id)

    const stockEnCarrito = productos.find(product => product.id === nuevoCarrito.id)

    if (productoEnCarrito) {
        if (nuevoCarrito.quantity === 0) {
            carrito = carrito.filter(product => product.id !== nuevoCarrito.id)
        }else if(stockEnCarrito.stock < productoEnCarrito.quantity+1) {
            alert('No hay stock suficiente')
            
        } else {
            productoEnCarrito.quantity = nuevoCarrito.quantity
        }
    } else {
        if (nuevoCarrito.quantity > 0) {
            carrito.push(nuevoCarrito)
        }
    }
 
    renderCarrito(carrito)
    renderProductos()
}

function renderCarrito() {
    let plantilla_html = '<h1>Carrito</h1>'

    for (const product of carrito) {
        plantilla_html += `
            <div> 
                <h3>${product.title}</h3>
                <p>Precio unitario:${product.price}</p>
                <p>Precio:${product.price * product.quantity}</p>
                <button class="btn-decrementar" data-id="${product.id}">-</button>
                <p class="contador-productos">${product.quantity}</p>
                <button class="btn-incrementar" data-product_id="${product.id}">+</button>
                <button class="btn-eliminar " data-product_id="${product.id}">Eliminar</button>
                
            </div>

        `
    }

    if (carrito.length === 0) {
        plantilla_html = `
            <h1>Carrito</h1>
            <p>El carrito está vacío</p>'
        `
    } else {
        plantilla_html += `
        <h2 class="precio-total"> Precio Total: ${calcularTotal()}</h2>
        <button class="confirmar-carrito-button">Confirmar compra</button>
        <button class="empty-cart-button">Vaciar carrito</button>
        `

    }

    carritoContenedor.innerHTML = plantilla_html
    const btnIncrementar = document.getElementsByClassName('btn-incrementar')
    for (const btn of btnIncrementar) {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.product_id)
            const product = carrito.find(p => p.id === id)
            setCarrito({
                id: product.id,
                title: product.title,
                price: product.price,
                quantity: product.quantity + 1
            })
        })
    }
    const btnDecrementar = document.getElementsByClassName('btn-decrementar')
    for (const btn of btnDecrementar) {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id)
            const product = carrito.find(p => p.id === id)
            setCarrito({
                id: product.id,
                title: product.title,
                price: product.price,
                quantity: product.quantity - 1
            })
        })
    }
    const emptyCartButton = document.querySelector('.empty-cart-button')
    if (emptyCartButton) {
        emptyCartButton.addEventListener('click', () => {
            carrito = []
            setCarrito(
                {
                    id: 0,
                    title: '',
                    price: 0,
                    quantity: 0
                }
            )
        })
    }
    const confirmarCarritoButton = document.querySelector('.confirmar-carrito-button')
    if (confirmarCarritoButton) {
        confirmarCarritoButton.addEventListener('click', () => {
            alert('El total de su compra es: ' + calcularTotal())
            carrito = []
            setCarrito({
                id: 0,
                title: '',
                price: 0,
                quantity: 0
            })
        })

    }

}
function calcularTotal() {
    let total = 0
    for (const product of carrito) {
        const productoSubtotal = product.price * product.quantity
        total = total + productoSubtotal
    }
    return total
}


function renderProductos() {
    let plantilla = '<h1 id="product-title">Productos</h1>'

    for (const product of productos) {
        const isInCart = carrito.find(p => p.id === product.id)

        plantilla += `
        <div class="product-card">
            <img src="${product.thumbnail}" alt="${product.title}" class="product-image"/>
            <h3 class="product-title">${product.title}</h3>
            <p class="product-description">${product.description}</p>
            <p class="product-price">$${product.price}</p>
            
            ${isInCart ?
                `<button class="btn-eliminar-products " data-product_id="${product.id}">Eliminar</button>`

                : `<button class="add-to-cart-button" data-id="${product.id}">Agregar al carrito</button>`
            }
              
        </div>
        `
    }

    productosContenedor.innerHTML = plantilla

    const addToCartButtons = document.getElementsByClassName('add-to-cart-button')
    for (const btn of addToCartButtons) {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id)
            const product = productos.find(p => p.id === id)

            setCarrito({
                id: product.id,
                title: product.title,
                price: product.price,
                quantity: 1
            })
        })
    }

    const btnEliminarProducts = document.getElementsByClassName('btn-eliminar-products')
    for (const btn of btnEliminarProducts) {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.product_id)
            const product = productos.find(p => p.id === id)
            setCarrito({
                id: product.id,
                title: product.title,
                price: product.price,
                quantity: 0
            })
        })
    }
    const btnEliminar = document.getElementsByClassName('btn-eliminar')
    for (const btn of btnEliminar) {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.product_id)
            const product = productos.find(p => p.id === id)
            setCarrito({
                id: product.id,
                title: product.title,
                price: product.price,
                quantity: 0
            })
        })
    }

}
fetchProductos()
renderCarrito()