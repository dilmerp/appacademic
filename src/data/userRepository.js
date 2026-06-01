export const fetchUsersFromApi = async () => {
  const API_URL = 'https://7p7s35xz-7241.brs.devtunnels.ms/api/Alumnos';

  try {
    const response = await fetch(API_URL, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error(`Error HTTP del servidor: ${response.status}`);
    }

    const data = await response.json();

    // Adaptador exacto basado en el modelo de Angular
    const mappedUsers = data.map((alumno) => {
      return {
        // Usamos 'codigo' como identificador único para la FlatList
        id: alumno.codigo ? alumno.codigo.toString() : Math.random().toString(),
        
        // Mapeamos el nombre completo directamente
        name: alumno.nombreCompleto || 'Alumno sin nombre',
        
        // Usamos el correo como texto secundario (role) y agregamos el estado
        role: `${alumno.emailPrincipal || 'Sin correo registrado'} - ${alumno.estado || 'Desconocido'}`
      };
    });

    return mappedUsers;

  } catch (error) {
    console.error("Error de conexión:", error);
    throw new Error("No se pudo conectar con el servidor de base de datos.");
  }
};