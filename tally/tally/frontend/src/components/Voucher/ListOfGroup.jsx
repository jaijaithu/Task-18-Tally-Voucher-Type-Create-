import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import config from '../../../utils/config'
import { toast } from 'react-toastify'
import axios from 'axios'

export default function ListOfGroup({isOpen, onClose, onSelect}) {
  if (!isOpen) 
    null

  const [group, setGroup] = useState([])

  const fetchGroup = async () => {
    try {
      const res = await axios.get(`${config.baseurl}get_group_list/`)
      console.log('res', res.data)
      if (res.status === 200) {
        setGroup(res.data.data)
      } else {
        toast.error('Failed to fetch Group')
      }
    } catch (e) {
      toast.error('Failed to fetch list of group')
    }
  }

  useEffect (() => {
    fetchGroup()
  },[])
  console.log('list of group', group)
  
  const navigate = useNavigate()
  return (
    <div className='p-6 bg-gray-50 border shadow-lg rounded-lg flex flex-col'>
      <div className='flex justify-between items-center mb-4'>
        <h3 className='font-bold text-xl'>List Of Group</h3>
        <button
          className='text-red-500 hover:text-red-600'
          onClick={onClose}
        >
          &times;
        </button>
      </div>

      {/* List of Group */}
      <div className='flex-1 overflow-y-auto'>
        {group.length === 0 ? (
          <p className='text-center mt-6'>No Groups Available</p>
        ) : (
          <ul className='rounded-lg border border-gray-200 bg-white shadow-md'>
            {group.map((list, index) => (
              <li
                key={index}
                className='p-3 cursor-pointer hover:bg-blue-50 flex justify-between items-center transition-colors'
                onClick={() => onSelect(list)}
              >
                <span className='font-medium'>{list.name}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
