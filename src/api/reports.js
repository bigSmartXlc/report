import axios from '../../axios'

export function getMenuList(){
  return axios.post('/v1/server/nav')
}

export function userHistroy(data){
  return axios.post('/v1/server/user/species/upload',data)
}

export function hotSearch(){
  return axios.post('/v1/server/species/info')
}

export function getSubMenuList(navid){
  return axios.post('/v1/server/subNav?navId='+navid)
}

export function getNews(data){
  return axios.post('/v1/server/news/list',data)
}

export function getNewsDetail(newsId){
  return axios.post('/v1/server/news/detail?newsId='+newsId)
}

export function uploadForm(data){
  return axios.post('/v1/server/species/upload', data)
}
export function uploadForm5(data){
  return axios.post('/v1/server/ai/species', data)
}

export function uploadForm2(data){
  return axios.post('/v1/server/molecular/upload', data)
}

export function getHomepageNews(){
  return axios.post('/v1/server/news/special')
}

export function getFeatureList(){
  return axios.post('/v1/server/feature/list')
}

export function searchDatabase(data){
  return axios.post('/v1/server/species/list', data)
}

export function searchFADatabase(data){
  return axios.post('/v1/server/species/fa', data)
}

export function searchFADatabaseSq(data){
  return axios.post('/v1/server/species/fa/sequence', data)
}

export function registerAPI(data){
  return axios.post('/v1/server/user/register', data)
}

export function loginAPI(data){
  return axios.post('/v1/server/user/login', data)
}

export function blastAll(data){
  return axios.post('/v1/server/blast', data)
}

export function blastByPage(data){
  return axios.post('/v1/server/blast/list', data)
}

export function blastDownload(data){
  return axios.get('/v1/server/blast/download?file_name='+data)
}

export function getDatabaseMenu(){
  return {
    "code": "0",
    "message": "SUCCESS",
    "data": [
      {
        id:0,
        name:'首页',
        path:'/database'
      },
      {
        id:1,
        name:'物种数据库',
        path:'/database/list'
      },
      {
        id:2,
        name:'分子指纹标签数据库',
        path:'/database/list/fa'
      },
      // {
      //   id:3,
      //   name:'上传水产品溯源数据库',
      //   path:'/database/form/3'
      // },
      {
        id:4,
        name:'分析和可视化',
        path:'/database/bi'
      },
      {
        id:5,
        name:'查证溯源',
        path:'/database/form/5'
      }
    ]
  }
}