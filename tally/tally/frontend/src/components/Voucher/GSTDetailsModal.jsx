import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { FaPlus } from 'react-icons/fa'
import config from '../../../utils/config'
import { toast } from 'react-toastify'
import CreateStateModal from './CreateStateModal'

export default function GSTDetailsModal({isOpen, onClose, onSave, stateName, transporterId}) {
    if(!isOpen)
        return null

    const [formData, setFormData] = useState({
        state:'',
        transporter:'No'
    })
    const [showStateList, setShowStateList] = useState(false)
    const [showStateModal, setShowStateModal] = useState(false)  
    const [states, setStates] = useState({})

    const fetchStates = async () => {
        try {
            const res = await axios.get(`${config.baseurl}get_states_list/`)
            if (res.status === 200){
                setStates(res.data.data)
            } else {
                toast.error('Failed to fetch states')
            }
        }catch(error){
            console.error('Failed to fetch states', error)
            toast.error('Failed to fetch states')
        }
    }

    useEffect(() => {
        fetchStates()
    },[])

    const updateField = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]:value
        }))
    }

    useEffect(() => {
        if(stateName) {
            setFormData(prev => ({
                ...prev,
                state: typeof stateName === 'object'
                    ? stateName.name
                    :stateName,
            }))
        }
    },[stateName, transporterId])

    const handleSubmit = async () => {
        try{
            /* ---------------- VALIDATION ---------------- */
            if(!formData.state) {
                toast.error('Please select Place of Supply (State)')
                return
            }

            if(!formData.transporter === 'Yes' && !transporterId) {
                toast.error('Transporter ID id required')
                return
            }

            /* ---------------- FIND STATE ID ---------------- */
            const selectedState = Object.values(states).find(
                s => s.name === formData.state
            )

            if(!selectedState) {
                toast.error('Invalid state selected')
                return
            }

            /* ---------------- PAYLOAD ---------------- */
            const payload = {
                state: selectedState.id,
                transporter:formData.transporter === 'Yes',
                transporter_id:formData.transporter === 'Yes' ? transporterId : null
            }

            /* ---------------- API CALL ---------------- */ 
            const res = await axios.post(`${config.baseurl}additional_gst_details/`, payload)

            if (res.status === 201) {
                toast.success('Additional GST details saved successfully')

                onSave?.(res.data)
                onClose()
            }
        } catch (error) {
            console.error('Failed to save additional gst failed:', error)
            toast.error('Failed to save additional gst detail')
        }
    }  

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50'>
        <div className='bg-white w-full max-w-lg rounded-xl p-6 shadow-lg'>
            <div className='flex justify-between items-center'>
                <h2 className='text-lg font-semibold mb-4'>Additional GST Details</h2>
                <button
                    className='text-red-500 hover:text-red-600 text-3xl'
                    onClick={onClose}
                >
                    &times;
                </button>
            </div>

            {/* GST Feilds */}
            <div className='space-y-3'>
                <div>
                    <label className="">Place of Supply (for Outward)</label>
                    <div
                        className="border border-gray-300 rounded-lg px-4 py-2.5 bg-white cursor-pointer text-sm flex justify-between items-center"
                        onClick={() => setShowStateList(true)}
                    >
                        {formData.state || "Select State"}
                        <FaPlus className='text-sm text-emerald-700'/>
                    </div>

                    {showStateList && (
                        <div
                            className="fixed inset-0 z-50 flex items-center justify-center bg-black/30"
                            onClick={() => setShowStateList(false)}
                        >
                            <div
                            className="bg-white w-80 max-h-96 overflow-y-auto rounded-xl shadow-xl"
                            onClick={e => e.stopPropagation()}
                            >
                            <div className='flex justify-between items-center'>
                                <h3 className="text-lg font-semibold px-4 py-2 border-b">Select States</h3>
                                <button 
                                    className='text-red-500 hover:text-red-600'
                                    onClick={() => setShowStateList(false)}
                                >
                                    &times;
                                </button>
                            </div>
                            <div className="px-4 py-2 border-t flex justify-end">
                                <button
                                    className="text-xs font-semibold text-emerald-700 border border-emerald-600 px-3 py-1.5
                                                rounded-md hover:bg-emerald-600 hover:text-white transition-all duration-200"
                                    onClick={() => setShowStateModal(true)}
                                >
                                    Add States
                                </button>
                            </div>
                            <ul className="p-4 space-y-2">
                                {Object.values(states).map(state => (
                                <li
                                    key={state.id}
                                    className="cursor-pointer px-3 py-2 rounded hover:bg-emerald-100"
                                    onClick={() => {
                                        setFormData(prev => ({
                                            ...prev,
                                            state:state.name
                                        }));
                                        setShowStateList(false);
                                    }}
                                >
                                    {state.name}
                                </li>
                                ))}
                            </ul>
                            </div>
                        </div>
                    )}
                </div>

                <div>
                <label className="block text-sm mb-1">
                    Is the party a Transporter
                </label>

                <select
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm
                            focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    value={formData.transporter}
                    onChange={(e) => updateField('transporter', e.target.value)}
                >
                    <option value="No">No</option>
                    <option value="Yes">Yes</option>
                </select>
                </div>

                {/* Transporter ID – shown only when Yes */}
                {formData.transporter === 'Yes' && (
                <div>
                    <label className="block text-sm mb-1">
                    Transporter ID
                    </label>

                    <input
                    type="text"
                    value={transporterId || ''}
                    readOnly
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm
                                bg-gray-100 cursor-not-allowed"
                    placeholder="Transporter ID"
                    />
                </div>
                )}
            </div>

            <div className="flex justify-between items-center gap-3 px-6 py-4 bg-slate-50 mt-5">
                <button
                    className="px-6 py-2.5 rounded-lg border text-sm font-medium bg-slate-100 hover:bg-gray-300"
                    onClick={onClose}
                >
                    Cancel
                </button>

                <button
                    className="px-6 py-2.5 rounded-lg bg-emerald-700 text-sm font-medium
                        text-white hover:bg-emerald-800 shadow-md"
                    onClick={handleSubmit}
                >
                    Save
                </button>
            </div>

            {showStateModal && (
                <CreateStateModal
                    isOpen={showStateModal}
                    onClose={() => setShowStateModal(false)}
                    onSave={() => {
                        fetchStates()
                        setShowStateModal(false)
                    }}
                />
            )}
        </div>
    </div>
  )
}
