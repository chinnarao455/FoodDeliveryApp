import React ,{useState}from 'react'
import'./Home.css'
import { Header } from './Header/Header'
import { ExploreMenu } from '../../ExploreMenu/ExploreMenu'
import {FoodDisplay }from '../../ExploreMenu/context/FoodDisplay/FoodDisplay'
import { FoodItem } from '../../ExploreMenu/context/FoodDisplay/FoodItem/FoodItem'
import { AppDownload } from '../../ExploreMenu/context/FoodDisplay/Footer/AppDownload/AppDownload'

 export const Home = () => {
  const[category,setCategory]=useState("All");
  return (
    <div>
    <Header/>
    <ExploreMenu category={category}setCategory={setCategory}/>
    <FoodDisplay category={category}/>
    <FoodItem  category={category}/>
    <AppDownload/>
    </div>
  )
}



