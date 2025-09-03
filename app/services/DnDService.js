import { AppState } from "../AppState.js"
import { ActiveSpell } from "../models/ActiveSpell.js"
import { ListSpell } from "../models/ListSpell.js"
import { api } from "../utils/Axios.js"

// @ts-ignore
// eslint-disable-next-line no-undef
export const dndApi = axios.create({
  baseURL: 'https://www.dnd5eapi.co/api/',
  timeout: 8000
})


export class DnDService {
  async getActiveSpell(spellIndex) {
    const response = await dndApi.get(`spells/${spellIndex}`)
    // Would you just look at it... 📩 
    console.log('Active Spell?', response.data)

    // When dealing with one object as a response
    AppState.activeSpell = new ActiveSpell(response.data)




  }


  async getSpells() {
    const response = await dndApi.get('spells')
    // console.log('📩 what is the response envelop', response.data)

    // console.log('before map', AppState.listSpells)
    AppState.listSpells = response.data.results.map(pojo => new ListSpell(pojo))
    // console.log('after map', AppState.listSpells)
  }


}


export const dndService = new DnDService()

