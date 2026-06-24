import axios from 'axios'
import React, { useState } from 'react'
import { toast } from 'react-toastify'
import config from '../../../utils/config'

export default function CreateBankModal({isOpen, onClose, onSave}) {
    const [name, setName] = useState('')

    if (!isOpen)
        return null

    const handleSubmit = async () => {
    if (!name.trim()) {
        toast.error('Bank name is required')
        return
    }

    try {
        const res = await axios.post(
        `${config.baseurl}create_banks/`,
        { name }
        )

        if (res.status === 201) {
        toast.success('Bank created successfully')

        // ✅ send created bank to parent
        onSave(res.data)

        onClose()
        }
    } catch (error) {
        console.error('Failed to create bank:', error)
        toast.error('Failed to create bank')
    }
    }

  return (
    <div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50'>
        <div className='bg-white w-xl rounded-2xl shadow-2xl'>
            <div  className='flex justify-between items-center px-4 py-3 bg-emerald-700 text-white rounded-t-2xl'>
                <h3 className='text-lg font-semibold'>Create Bank</h3>
                <button
                    className='text-red-500 hover:text-red-600 text-2xl'
                    onClick={onClose}
                >&times;</button>
            </div>

            <div className='p-4'>
                <label className="text-sm block mb-1">Bank Name</label>
                <input 
                    type="text" 
                    className='w-full border rounded px-3 py-2'
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder='Enter Bank name'
                />
            </div>

            {/* Footer */}
            <div className='flex justify-between gap-3 px-4 py-3 border-t'>
                <button
                    className='px-4 py-2 border rounded'
                    onClick={onClose}
                >
                    Cancel
                </button>

                <button
                    className='px-4 py-2 border rounded bg-emerald-600'
                    onClick={handleSubmit}
                >
                    Save
                </button>
            </div>
        </div>
    </div>
  )
}
