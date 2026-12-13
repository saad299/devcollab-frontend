'use client'

import { useState } from "react"
import Image from 'next/image'
import Link from "next/link"
import { updateRequestStatus } from "@/services/requests"
import useToast from "@/hooks/useToast"

function RequestCard({ request, onStatusUpdate }) {
    const { id, message, status, created_at, requester_data, project_detail } = request;
    const [loading, setLoading] = useState(false)
    const [currentStatus, setCurrentStatus] = useState(status)
    const [showAcceptModal, setShowAcceptModal] = useState(false)
    const { showToast } = useToast()

    const handleStatusUpdate = async(newStatus) => {
        setLoading(true)

        try {
            await updateRequestStatus(
                project_detail.id,
                id,
                newStatus
            )
            setCurrentStatus(newStatus)
            if (onStatusUpdate) {
                onStatusUpdate(id, newStatus)
            }
        } catch (error) {
            alert('Error updating request status: ' + error.message)
        } finally {
            setLoading(false)
        }
    }

    const handleAcceptClick = () => {
        setShowAcceptModal(true)
    }

    const handleConfirmAccept = async() => {
        setShowAcceptModal(false)
        await handleStatusUpdate('accepted')
        // TODO: Replace with email notifications in Phase 2 - Temporary frontend-only solution
        showToast(
            `Request accepted! Share your contact info with ${requester_data.name} to start collaborating.`,
            'success'
        )
    }

    return (
        <div className="bg-white border border-gray-200 rounded-xl px-4 sm:px-5 py-4">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-3">
                        {requester_data.avatar ? (
                            <Image 
                                src={requester_data.avatar} 
                                alt={requester_data.name} 
                                width={40} 
                                height={40}
                                className="rounded-full"
                            />
                        ) : (
                            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                                <span className="text-gray-500 font-medium">
                                    {requester_data.name?.charAt(0) || '?'}
                                </span>
                            </div>
                        )}
                        <div className="flex-1 min-w-0">
                            <Link 
                                href={`/profile/${requester_data.username}`}
                                className="font-semibold text-gray-900 hover:text-blue-600 transition-colors"
                            >
                                {requester_data.name}
                            </Link>
                            <p className="text-sm text-gray-500">@{requester_data.username}</p>
                        </div>
                    </div>

                    {requester_data.skills && requester_data.skills.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-3">
                            {requester_data.skills.slice(0, 4).map((skill, index) => (
                                <span 
                                    key={index}
                                    className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full"
                                >
                                    {skill}
                                </span>
                            ))}
                            {requester_data.skills.length > 4 && (
                                <span className="text-xs text-gray-400">
                                    +{requester_data.skills.length - 4} more
                                </span>
                            )}
                        </div>
                    )}

                    <div className="mb-3">
                        <p className="text-sm text-gray-700 bg-gray-50 rounded-lg p-3">
                            {message.length > 200 ? message.slice(0, 200) + '...' : message}
                            {message.length > 200 && (
                                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium ml-2">
                                    Read More
                                </button>
                            )}
                        </p>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-gray-500">
                        <span>Project: {project_detail.title}</span>
                        <span>·</span>
                        <span>{new Date(created_at).toLocaleDateString()}</span>
                    </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-2 shrink-0">
                    {currentStatus === 'pending' && (
                        <>
                            <button
                                className="bg-green-500 text-white hover:bg-green-600 px-4 py-2 rounded-lg font-medium transition-colors cursor-pointer disabled:opacity-50"
                                disabled={loading}
                                onClick={handleAcceptClick}>
                                {loading ? 'Updating...' : 'Accept'}
                            </button>
                            <button
                                className="bg-red-500 text-white hover:bg-red-600 px-4 py-2 rounded-lg font-medium transition-colors cursor-pointer disabled:opacity-50"
                                disabled={loading}
                                onClick={() => handleStatusUpdate('rejected')}>
                                {loading ? 'Updating...' : 'Reject'}
                            </button>
                        </>
                    )}
                    {currentStatus === 'accepted' && (
                        <span className="bg-green-50 text-green-700 px-4 py-2 rounded-lg font-medium">
                            Accepted
                        </span>
                    )}
                    {currentStatus === 'rejected' && (
                        <span className="bg-red-50 text-red-700 px-4 py-2 rounded-lg font-medium">
                            Rejected
                        </span>
                    )}
                </div>
            </div>

            {/* Accept Confirmation Modal */}
            {/* TODO: Replace with email notifications in Phase 2 - Temporary frontend-only solution */}
            {showAcceptModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl max-w-md w-full p-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">
                            Accept Collaboration Request?
                        </h3>
                        <p className="text-sm text-gray-600 mb-4">
                            You're about to accept <span className="font-medium">{requester_data.name}</span>'s (@{requester_data.username}) request for project "{project_detail.title}".
                        </p>
                        <div className="bg-gray-50 rounded-lg p-4 mb-4">
                            <p className="text-sm font-medium text-gray-700 mb-2">Next Steps:</p>
                            <ul className="text-sm text-gray-600 space-y-1">
                                <li>• Share your contact info with them</li>
                                <li>• Their email: {requester_data.email}</li>
                            </ul>
                            <div className="mt-3">
                                <Link
                                    href={`/profile/${requester_data.username}`}
                                    className="text-sm text-blue-600 hover:underline"
                                >
                                    View their profile →
                                </Link>
                            </div>
                        </div>
                        <div className="flex gap-3 justify-end">
                            <button
                                onClick={() => setShowAcceptModal(false)}
                                className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleConfirmAccept}
                                disabled={loading}
                                className="px-4 py-2 text-sm font-medium text-white bg-green-500 hover:bg-green-600 rounded-lg transition-colors disabled:opacity-50"
                            >
                                {loading ? 'Accepting...' : 'Confirm Accept'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default RequestCard;