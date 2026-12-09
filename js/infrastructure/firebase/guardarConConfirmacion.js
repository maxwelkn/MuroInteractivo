import { getDoc, serverTimestamp, setDoc } from 'firebase/firestore/lite'

export function coincidenCampos(documento, cambios) {
  return Object.entries(cambios).every(([campo, valor]) => documento[campo] === valor)
}

export async function guardarConConfirmacion(referencia, campos, campoFecha) {
  try {
    await setDoc(referencia, { ...campos, [campoFecha]: serverTimestamp() })
  } catch (error) {
    // Una respuesta perdida puede coincidir con una escritura que sí llegó a Firestore.
    const existente = (await getDoc(referencia).catch(() => null))?.data()
    if (!existente || !coincidenCampos(existente, campos)) throw error
  }
}
