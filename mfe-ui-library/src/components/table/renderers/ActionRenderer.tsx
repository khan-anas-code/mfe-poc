import React from 'react'
import type { ActionRendererProps } from '../types/table.types'

function ActionRenderer({
    isEditing,
    onCancelClick,
    onDeleteClick,
    onEditClick,
    onSaveClick
}: ActionRendererProps<any>) {
    return (
        <div className='flex gap-2'>
            {isEditing ? (

                <>
                    <button onClick={onSaveClick} className='px-2 py-1 bg-green-500 text-white rounded'>Save</button>
                    <button onClick={onCancelClick} className='px-2 py-1 bg-gray-400 text-white rounded'>Cancel</button>
                </>
            ) : <>
                <button onClick={onEditClick} className='px-2 py-1 bg-blue-500 text-white rounded'>Edit</button>
                <button onClick={onDeleteClick} className='px-2 py-1 bg-red-400 text-white rounded'>Delete</button>
            </>
            }
        </div>
    )
}

export default ActionRenderer