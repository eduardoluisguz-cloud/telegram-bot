global.__basedir = __dirname // para tener la ruta base del proyecto

const app = require('./src/app') // Separa en archivos la responsabilidad y que con esto haces la llamada 
const PORT = process.env.PORT || 8080 //Este seria el puerto que hablaria con mi api // No se ejecutara esta linea hasta que no termine la linea superior // Puerto reglamentario 4043 certificadoDigital 

const server = app.listen(PORT, () => {
  console.log('El servidor está corriendo en el puerto 8080.')
})