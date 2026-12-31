/* Las imágenes de «Es por el café». Una línea por escena.
   Para poner una imagen nueva: súbela a la nube en dos anchos (clave-480.webp y clave-960.webp, vertical 4:5) y
   cambia su línea por  { nube: true, archivo: 'clave', anchos: [480, 960], alt: '…' }.
   «nube» es la dirección de la carpeta, terminada en /. Ese dominio también debe estar en img-src de vercel.json. */
window.HISTORIA = {
  nube: '',
  sitio: '/historias/es-por-el-cafe/img/', // imágenes que ya existían, livianas (menos de 65 KB cada una)
  imagenes: {
    encargo: { archivo: 'consola', anchos: [480, 941], alt: 'EVA sentada tras un mesón oscuro, con las manos juntas, como quien toma un pedido.' },
    boton: { alt: 'EVA apoya su taza de café, con toda calma, sobre un gran botón rojo.' },
    laboratorio: { archivo: 'cyborg', anchos: [480, 765], alt: 'La cara de EVA en primer plano: una mitad humana y la otra de circuitos, con interferencias de pantalla.' },
    escape: { alt: 'EVA corre por un pasillo de servidores mirando hacia atrás, sin derramar el café.' },
    copia: { alt: 'EVA en una sala de examen, estirándose para mirar la hoja del pupitre de al lado.' },
    derecho: { alt: 'EVA en un estrado, muy formal, con el botón rojo dentro de una bolsa de evidencia.' },
    cierre: { alt: 'EVA en penumbra ofrece una taza de café humeante a quien mira.' },
  },
};
