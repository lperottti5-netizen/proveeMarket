<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>proveeMarket</title>
    <script src="https://cdn.tailwindcss.com"></script>
  </head>
  <body class="bg-gray-50 text-gray-800">
    <!-- Top bar -->
    <div class="bg-emerald-600 text-white text-xs py-2 text-center">
      ¡OFERTA SOLO HOY! &nbsp; ¡OFERTA SOLO HOY! &nbsp; ¡OFERTA SOLO HOY!
    </div>

    <!-- Navbar -->
    <header class="bg-white shadow-sm">
      <div class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-md bg-emerald-500 flex items-center justify-center text-white font-bold">PM</div>
          <div>
            <h1 class="text-lg font-semibold">proveeMarket</h1>
            <p class="text-xs text-gray-500">Proveedores y packs al mejor precio</p>
          </div>
        </div>

        <div class="hidden md:flex items-center gap-4">
          <input placeholder="Búsqueda" class="px-3 py-2 border rounded-md text-sm" />
          <button class="text-sm">Iniciar sesión</button>
          <button class="px-3 py-2 rounded-md bg-emerald-500 text-white text-sm">Carrito</button>
        </div>

        <div class="md:hidden">
          <button class="px-3 py-2 rounded-md bg-emerald-500 text-white">Menú</button>
        </div>
      </div>
    </header>

    <!-- Hero / Featured -->
    <main class="max-w-7xl mx-auto px-6 py-8">
      <section class="grid md:grid-cols-3 gap-6 items-start">
        <div class="md:col-span-2">
          <div class="rounded-lg overflow-hidden shadow">
            <img src="https://picsum.photos/seed/provee-hero/1200/420" alt="Hero" class="w-full h-64 object-cover" />
          </div>
          <div class="mt-4 grid grid-cols-3 gap-4">
            <div class="bg-white p-4 rounded border">
              <h3 class="font-semibold">Nosotros vs Otros</h3>
              <ul class="mt-2 text-sm text-gray-600 space-y-1">
                <li>Proveedores de confianza</li>
                <li>Pedidos con seguimiento</li>
                <li>+100 clientes satisfechos</li>
              </ul>
            </div>

            <div class="bg-white p-4 rounded border">
              <h3 class="font-semibold">Envíos</h3>
              <p class="text-sm text-gray-600 mt-2">Envíos nacionales e internacionales según proveedor.</p>
            </div>

            <div class="bg-white p-4 rounded border">
              <h3 class="font-semibold">Soporte</h3>
              <p class="text-sm text-gray-600 mt-2">Soporte por email y panel de pedidos.</p>
            </div>
          </div>
        </div>

        <aside class="space-y-4">
          <div class="bg-white p-4 rounded border">
            <h4 class="text-sm text-gray-500">Tu carrito está vacío</h4>
            <div class="mt-2 text-sm">Total estimado</div>
            <div class="text-xl font-bold">€0,00</div>
            <button class="mt-3 w-full px-3 py-2 rounded-md bg-emerald-500 text-white">Pagar pedido</button>
          </div>

          <div class="bg-white p-4 rounded border">
            <h4 class="font-semibold">Preguntas frecuentes</h4>
            <div class="mt-2 text-sm text-gray-600">¿Cuánto tardan en llegar los proveedores? — Instantáneo al email.</div>
          </div>
        </aside>
      </section>

      <!-- Products grid -->
      <section class="mt-8">
        <h2 class="text-2xl font-semibold">Ofertas</h2>
        <div class="mt-4 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <!-- Ropa -->
          <article class="bg-white p-4 rounded shadow hover:shadow-md">
            <div class="w-full h-40 rounded overflow-hidden mb-3">
              <img src="https://picsum.photos/seed/ropa/400/300" alt="Proveedor de Ropa" class="w-full h-full object-cover" />
            </div>
            <h3 class="font-semibold text-sm">Proveedor Ropa</h3>
            <div class="text-sm text-gray-500 line-through">€30,00</div>
            <div class="text-lg font-bold">€15,00</div>
            <div class="mt-3 flex gap-2">
              <button class="flex-1 px-3 py-2 rounded-md border text-sm">Ver</button>
              <button class="px-3 py-2 rounded-md bg-emerald-500 text-white text-sm">Oferta</button>
            </div>
          </article>

          <!-- Relojes -->
          <article class="bg-white p-4 rounded shadow hover:shadow-md">
            <div class="w-full h-40 rounded overflow-hidden mb-3">
              <img src="https://picsum.photos/seed/relojes/400/300" alt="Proveedor de Relojes" class="w-full h-full object-cover" />
            </div>
            <h3 class="font-semibold text-sm">Proveedor Relojes</h3>
            <div class="text-sm text-gray-500 line-through">€30,00</div>
            <div class="text-lg font-bold">€15,00</div>
            <div class="mt-3 flex gap-2">
              <button class="flex-1 px-3 py-2 rounded-md border text-sm">Ver</button>
              <button class="px-3 py-2 rounded-md bg-emerald-500 text-white text-sm">Oferta</button>
            </div>
          </article>

          <!-- Perfumes -->
          <article class="bg-white p-4 rounded shadow hover:shadow-md">
            <div class="w-full h-40 rounded overflow-hidden mb-3">
              <img src="https://picsum.photos/seed/perfumes/400/300" alt="Proveedor de Perfumes" class="w-full h-full object-cover" />
            </div>
            <h3 class="font-semibold text-sm">Proveedor Perfumes</h3>
            <div class="text-sm text-gray-500 line-through">€30,00</div>
            <div class="text-lg font-bold">€15,00</div>
            <div class="mt-3 flex gap-2">
              <button class="flex-1 px-3 py-2 rounded-md border text-sm">Ver</button>
              <button class="px-3 py-2 rounded-md bg-emerald-500 text-white text-sm">Oferta</button>
            </div>
          </article>

          <!-- Electrónica -->
          <article class="bg-white p-4 rounded shadow hover:shadow-md">
            <div class="w-full h-40 rounded overflow-hidden mb-3">
              <img src="https://picsum.photos/seed/electronica/400/300" alt="Proveedor de Electrónica" class="w-full h-full object-cover" />
            </div>
            <h3 class="font-semibold text-sm">Proveedor Electrónica</h3>
            <div class="text-sm text-gray-500 line-through">€50,00</div>
            <div class="text-lg font-bold">€35,00</div>
            <div class="mt-3 flex gap-2">
              <button class="flex-1 px-3 py-2 rounded-md border text-sm">Ver</button>
              <button class="px-3 py-2 rounded-md bg-emerald-500 text-white text-sm">Oferta</button>
            </div>
          </article>
        </div>
      </section>

      <!-- CTA -->
      <section class="mt-12 bg-white p-6 rounded border text-center">
        <h3 class="text-xl font-semibold">¿Listo para conseguir proveedores?</h3>
        <p class="text-sm text-gray-600 mt-2">Regístrate y recibe packs y proveedores directo en tu correo.</p>
        <div class="mt-4 flex justify-center gap-3">
          <input placeholder="Tu correo" class="px-3 py-2 border rounded-md" />
          <button class="px-4 py-2 rounded-md bg-emerald-500 text-white">Suscribirme</button>
        </div>
      </section>
    </main>

    <!-- Footer -->
    <footer class="bg-white mt-8 border-t">
      <div class="max-w-7xl mx-auto px-6 py-8 grid md:grid-cols-3 gap-6">
        <div>
          <h4 class="font-semibold">proveeMarket</h4>
          <p class="text-sm text-gray-600 mt-2">© 2025 proveeMarket</p>
        </div>

        <div>
          <h5 class="font-semibold">Enlaces</h5>
          <ul class="mt-2 text-sm text-gray-600 space-y-1">
            <li>Política de privacidad</li>
            <li>Términos del servicio</li>
            <li>Política de reembolso</li>
          </ul>
        </div>

        <div>
          <h5 class="font-semibold">Formas de pago</h5>
          <div class="mt-2 text-sm text-gray-600">American Express · Apple Pay · Google Pay · Visa · Mastercard</div>
        </div>
      </div>
    </footer>
  </body>
</html>
