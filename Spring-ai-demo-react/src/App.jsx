import React, { useState } from 'react'
import './App.css'
import ImageGenerator from './Components/imageGenerator'
import ChatGenerator from './Components/chatGenerator'
import RecipeGenerator from './Components/recipeGenerator'

function App() {
  
  const[activeTab, setActiveTab] = useState ('image-generator')

  const handleTabChange = (tab)=>{
    //alert(tab)
    setActiveTab(tab)
  }
  return (
  <div className='App'>
    <button className={activeTab === 'image-generator' ? 'active': ''}
    onClick={()=> handleTabChange('image-generator')}>Image Generator</button>
    <button className={activeTab === 'chat-generator' ? 'active': ''}
    onClick={()=> handleTabChange('chat-generator')}>Ask AI</button>
    <button className={activeTab === 'recipe-generator' ? 'active': ''}
    onClick={()=> handleTabChange('recipe-generator')}>Recipe Generator</button>

    <div>
      {activeTab === 'image-generator' && <ImageGenerator/>}
      {activeTab === 'chat-generator' && <ChatGenerator/>}
      {activeTab === 'recipe-generator' && <RecipeGenerator/>}
    </div>

  </div>

  );
}

export default App
