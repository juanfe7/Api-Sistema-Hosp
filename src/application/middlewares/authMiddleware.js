const jwt = require('jsonwebtoken');
// En el futuro, usaremos la llave pública (.pem) como dice el documento
const PUBLIC_KEY = process.env.JWT_PUBLIC_KEY; 

const authMiddleware = (rolesPermitidos = []) => {
    return (req, res, next) => {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ message: 'No autenticado. Token faltante.' });
        }

        const token = authHeader.split(' ')[1];

        try {
            // Validamos el token (RS256 según el requerimiento RF1)
            const decoded = jwt.verify(token, PUBLIC_KEY, { algorithms: ['RS256'] });
            req.user = decoded;

            // Verificamos el Rol (Requerimiento RN2)
            if (rolesPermitidos.length > 0 && !rolesPermitidos.includes(decoded.rol)) {
                return res.status(403).json({ message: 'No tienes permisos para esta acción.' });
            }

            next(); // Todo bien, pase al controlador
        } catch (error) {
            return res.status(401).json({ message: 'Token inválido o expirado.' });
        }
    };
};

module.exports = authMiddleware;