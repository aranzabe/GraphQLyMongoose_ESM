import { v4 as uuidv4 } from 'uuid';
//const { addPersona, getPersona, removePersonaAt, updatePersonaAt, valores } = require('../database/basededatos.js');
import {usuariosGet, usuarioGet, usuariosPost, usuariosPut, usuariosDelete} from '../controllers/userController_GQL.js';
import {addComentario, comentariosGet, comentariosGetAsignados, comentarioGetAsignadoA} from '../controllers/commentsController_GQL.js';


const resolvers = {
 Query: {
    personas: () => usuariosGet(),
    persona: (_, { pid }) => usuarioGet(pid),
    comentarios: () => comentariosGet(),
    comentariosAsignados: () => comentariosGetAsignados(),
    comentariosAsignadosA: (_, { id }) => comentarioGetAsignadoA(id)
 },
 Mutation: {
    agregarPersona: (_, { id, nombre, edad, tfno }) => {
      const nuevaPersona = {
         id: id,
         nombre: nombre,
         edad: edad,
         tfno: tfno,
       };
 
       const personaAgregada = usuariosPost(nuevaPersona);
 
       return personaAgregada;
    },
    eliminarPersona: (_, { id }) => {
      const resp = usuariosDelete(id)
      return resp
    },
    actualizarPersona: (_, { id, nombre, edad, tfno }) => {
      const resp = usuariosPut(id, {id, nombre, edad, tfno })
      return resp
    },
    agregarComentario: async (_, { idU, comment }) => {
      const resp = addComentario(idU, comment)
      return resp
    }
 },
};


export default resolvers;