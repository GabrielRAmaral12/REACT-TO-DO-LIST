import { useState } from 'react';
import type { ToDoItem } from './types/ToDoItem';

const Page = () =>{
  const [inputItem, setInputItem] = useState('');
  const [list, setList] = useState<ToDoItem[]>([
    
  ])

  const handleAddButton = () =>{
    if(inputItem.trim() === '') return
    setList([...list, { label: inputItem, checked: false}])
    setInputItem('');
  }

  const deleteItem = (index: number) =>{
    setList(list.filter((item, key) => index !== key))
  }

  const toggleItem = (index: number) =>{
    const newList = [...list]
    newList[index].checked = !newList[index].checked
    setList(newList)
  }

  return(
    <div className="min-h-screen w-full flex flex-col items-center bg-gray-200">
      <h1 className="text-3xl mt-3">Lista de Tarefas</h1>

      <div className="flex w-full max-w-lg gap-1">
        <input 
          className=" flex-1 p-3 text-black font-bold border rounded-md bg-gray-500"
          type="text"
          placeholder="Digite sua tarefa"
          value={inputItem}
          onChange={event => setInputItem(event.target.value)}
        />

        <button className=" bg-gray-500 border rounded-md font-medium cursor-pointer p-1" onClick={handleAddButton}>Adicionar</button>
      </div>
        <p className="text-2xl">{list.length} itens na lista</p>

        <ul>
          {list.map((item, index) => (
            <li key={index} className="text-2xl">
              <input className="w-4 h-4 mr-2"
                type="checkbox"
                checked={item.checked}
                onChange={() => toggleItem(index)}
              />
              {item.label} 
              <button className=" bg-gray-500 border rounded-md cursor-pointer p-1 hover:underline ml-3 mt-3"
                onClick={() => deleteItem(index)}>Deletar</button>
            </li>
          ))}
        </ul>
    </div>
  )
}

export default Page;