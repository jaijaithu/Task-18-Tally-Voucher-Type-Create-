import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import HSNGSTClassification from './HSNGSTClassification'
import config from '../../../utils/config'

export default function ListofClassification({isOpen, onClose, onSelect}) {
    if (!isOpen)
        return null

    const [classification, setClassification] = useState([])
    const [showCreateModal, setShowCreateModal] = useState(false)

    const fetchClassification = async () => {
        try {
            const res = await axios.get(`${config.baseurl}get_list_of_classification/`)
            if (res.status === 200) {
                setClassification(res.data.data)
            } else {
                toast.error('Failed to fetch the data')
            }
        } catch(error){
            console.error('Error fetching classification data', error)
            toast.error('Failed to fetch data')
        }
    }

    useEffect(() => {
        fetchClassification()
    },[])

    const handleSubmit = (item) => {
        if(!item || !item.name) {
            console.warn('Invalid classification returned:', item)
            return
        }

        setClassification(prev => [item, ...prev])
        onSelect(item)
        setShowCreateModal(false)
    }
  return (
    <div>
        <div className='p-6 bg-slate-50 border-l shadow-lg rounded-lg flex flex-col'>
            <div className='flex justify-between items-center mb-4'>
                <h3 className='font-bold text-xl'>List of Classification</h3>
                <button
                    className='text-red-500 hover:text-red-600'
                    onClick={onClose}
                >
                    &times;
                </button>
            </div>

            <button
                className='w-full mb-4 py-2 px-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors'
                onClick={() => setShowCreateModal(true)}
            >
                + Create New Classification
            </button>
            <div className='flex-1 overflow-y-auto'>
                {classification.length === 0 ? (
                    <p className='text-centermt-6'>No Classifications Found</p>
                ) : (
                    <ul className='divide-y rounded-lg border border-gray-200 bg-white shadow-sm'>
                        {classification.map((list, index) => (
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

            {showCreateModal && (
                <HSNGSTClassification
                    isOpen={showCreateModal}
                    onClose={() => setShowCreateModal(false)}
                    onSave={handleSubmit}
                />
            )}
        </div>
    </div>
  )
}
