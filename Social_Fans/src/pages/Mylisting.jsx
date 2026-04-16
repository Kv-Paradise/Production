import { ArrowDownCircleIcon, CheckCircle, Container, DollarSign, Plus, TrendingUp, Wallet, Coins, LockIcon, Star, BanIcon, Clock3, XCircle, TrashIcon, EyeOffIcon, EyeIcon, Pencil } from 'lucide-react';
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import StartCard from '../components/StartCard';
import { Users } from 'lucide-react';
import { platformIcons } from '../assets/assets';
import { toggleFeatured as toggleFeaturedAction } from '../app/features/listingSlice';
import CredentialSubmission from '../components/CredentialSubmission';
import WithdrawModel from '../components/WithdrawModel';

const Mylisting = () => {
  const listingState = useSelector((state) => state.listing ?? {});
  const currency = import.meta.env.VITE_CURRENCY || "$";
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [showCredentialSubmission, setShowCredentialSubmission] = useState(null)
  const [showWithdrawal, setShowWithdrawl] = useState(null)

  const userListings = Array.isArray(listingState.userListings) ? listingState.userListings : [];
  const balance = listingState.balance ?? {};

  const totalValue = userListings.reduce((sum, listing) => sum + Number(listing?.price || 0), 0);
  const activeListings = userListings.filter((listing) => listing?.status === "active").length;
  const soldListings = userListings.filter((listing) => listing?.status === "sold").length;

  const formatNumber = (num) => {
    const value = Number(num || 0);
    if (value >= 1000000) return (value / 1000000).toFixed(1) + "M";
    if (value >= 1000) return (value / 1000).toFixed(1) + "K";
    return value.toString()
  }

  const formatMoney = (value) => Number(value || 0).toLocaleString();

  const getStatusIcon = (status) => {
    switch (status) {
      case "active":
        return <CheckCircle className='size-3.5' />
      case "ban":
        return <BanIcon className='size-3.5' />
      case "sold":
        return <DollarSign className='size-3.5' />
      case "inactive":
        return <XCircle className='size-3.5' />
      case "pending":
      default:
        return <Clock3 className='size-3.5' />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "text-green-800";
      case "ban":
        return "text-red-800";
      case "sold":
        return "text-indigo-800";
      case "inactive":
        return "text-gray-800";
      case "pending":
      default:
        return "text-gray-800";
    }
  }

  const toggleStatus = async () => {

  }
  const deleteListing = async () => {

  }
  const markAsFeatured = async () => {

  }

  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-32 pt-8'>
      {/* Header */}
      <div className='flex flex-col md:flex-row justify-between items-start md:items-center mb-8'>
        <div>
          <h1 className='text-3xl font-bold text-gray-800'>My Listings</h1>
          <p className='text-gray-600 mt-1'>Manage your listings and view their performance.</p>
        </div>
        <button onClick={() => navigate('/create-listing')} className='bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded font-medium flex items-center space-x-2 mt-4 md:mt-0 '>
          <Plus className='size-4 ' />
          <span>New Listing</span>
        </button>
      </div>
      {/* Stats */}
      <div className='grid grid-cols-1 md:grid-cols-4 gap-6 mb-8'>
        <StartCard title="Total Value" value={`${currency}${totalValue}`} icon={<DollarSign className='text-yellow-600' />} color="yellow" />
        <StartCard title="Active Listings" value={activeListings} icon={<CheckCircle className='text-green-600' />} color="green" />
        <StartCard title="Sold Listings" value={soldListings} icon={<TrendingUp className='text-indigo-600' />} color="indigo" />
        <StartCard title="Balance" value={`${currency}${balance?.available || 0}`} icon={<Container className='text-blue-600' />} color="blue" />
      </div>
      {/* Balance Section */}
      <div className='flex flex-col sm:flex-row justify-between gap-4 xl:gap-20 p-6 mb-10 bg-white rounded-xl border border-gray-100'>
        {[
          { label: 'Earned', value: balance?.earned || 0, icon: Wallet },
          { label: 'Withdrawn', value: balance?.withdrawn ?? balance?.withdraw ?? 0, icon: ArrowDownCircleIcon },
          { label: 'Available', value: balance?.available || 0, icon: Coins },
        ].map((item, index) => (
          <div onClick={()=> item.label === "Available" && setShowWithdrawl(true)} key={index} className='flex flex-1 items-center justify-between p-4 rounded-lg border border-gray-400 cursor-pointer'>
            <div className='flex items-center gap-3'>
              <item.icon className='text-gray-500 w-6 h-6' />
              <span className='font-medium text-gray-600'>{item.label}</span>
            </div>
            <span>
              {currency}
              {Number(item.value).toFixed(2)}
            </span>
          </div>
        ))}
      </div>
      {/* Listing */}
      {userListings.length === 0 ? (
        <div className='bg-white rounded-lg border border-gray-100 p-16 text-center'>
          <div className='w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4'>
            <Plus className='w-8 h-8 text-gray-400' />
          </div>
          <h3 className='text-xl font-medium text-gray-800 mb-2'>No listings found</h3>
          <p className='text-gray-600 mb-6'>Start by creating your first listing</p>
          <button
            onClick={() => navigate("/create-listing")}
            className='bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-medium'
          >
            Create First Listing
          </button>
        </div>
      ) : (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {userListings.map((listing, index) => (
            <div
              key={listing?.id || index}
              className='bg-white rounded-lg border border-gray-200 hover:shadow-lg shadow-gray-200/70 transition-shadow'
            >
              <div className='p-6'>
                <div className='flex items-start gap-4 justify-between mb-4'>
                  {platformIcons?.[listing?.platform]}
                  <div className='flex-1'>
                    <div className='flex justify-between items-start'>
                      <h3 className='text-lg font-semtbold text-gray-800'>{listing?.title || 'Untitled listing'}</h3>
                      <div className='flex items-center gap-2'>
                        <div className='relative group'>
                          <LockIcon size={14} />
                          <div className='invisible group-hover:visible absolute right-0 top-0 pt-4.5 z-10'>
                            <div className='bg-white text-gray-600 text-xs rounded border border-gray-200 p-2 px-3'>
                              {listing?.isCredentialSubmitted && (
                                <>
                                  <button onClick={()=> setShowCredentialSubmission(listing)} className='flex items-center gap-2 text-nowrap'>Add Credential</button>
                                  <hr className="border-gray-200 my-2" />
                                </>
                              )}
                              <button className='text-nowrap'>
                                Status: {" "}
                                <span className={
                                  listing?.isCredentialSubmitted ? listing?.isCredentialVerified ? listing?.isCredentialChanged ? "text-green-600" : "text-indigo-600" : "text-slate-600" : "text-red-600"
                                }>
                                  {listing?.isCredentialSubmitted ? listing?.isCredentialVerified ? listing?.isCredentialChanged ? "Changed" : "Verified" : "Submitted" : "Not Submitted"}
                                </span>
                              </button>
                            </div>
                          </div>
                        </div>
                        {listing?.status === "active" && (
                          <button
                            type="button"
                            onClick={() => dispatch(toggleFeaturedAction(listing?.id))}
                            className='cursor-pointer rounded-sm'
                            aria-label={listing?.featured ? "Remove featured" : "Mark as featured"}
                            title={listing?.featured ? "Remove featured" : "Mark as featured"}
                          >
                            <Star
                              onClick={() => markAsFeatured(listing?.id)}
                              size={18}
                              strokeWidth={1.8}
                              className={listing?.featured ? "text-yellow-500 fill-yellow-500" : "text-yellow-500"}
                            />
                          </button>
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600"><span>@{listing?.username || 'unknown'}</span></p>
                  </div>
                </div>

                <div className='space-y-4'>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className='flex items-center space-x-2'>
                      <Users className="size-4 text-gray-400" />
                      <span>{formatNumber(listing?.followers_count || 0)} Followers</span>
                    </div>
                    <span className={`flex items-center justify-end gap-1 ${getStatusColor(listing?.status)}`}>
                      {getStatusIcon(listing?.status)}{" "}<span>{listing?.status || 'pending'}</span>
                    </span>
                    <div className='flex items-center gap-2 whitespace-nowrap'>
                      <TrendingUp className="size-4 text-gray-400" />
                      <span>{Number(listing?.engagement_rate || 0)}% engagement</span>
                    </div>
                  </div>

                  <div className='flex items-center justify-between pt-3 border-t border-gray-200'>
                    <span>
                      {currency}
                      {formatMoney(listing?.price)}
                    </span>
                    <div className='flex items-center space-x-2'>
                      {listing?.status !== "sold" && (
                        <button onClick={() => deleteListing(listing?.id)} className='p-2 border border-gray-300 rounded-lg hover:bg-gray-50 hover:text-red-500'>
                          <TrashIcon className='size-4' />
                        </button>
                      )}
                      <button onClick={() => navigate(`/edit-listing/${listing?.id}`)} className='p-2 border border-gray-300 rounded-lg hover:bg-gray-50 hover:text-indigo-600'>
                        <Pencil className="size-4" />
                      </button>
                      <button onClick={() => toggleStatus(listing?.id)} className='p-2 border border-gray-300 rounded-lg hover:bg-gray-50 hover:text-purple-600'>
                        {listing?.status === "active" && (<EyeOffIcon className="size-4" />)}
                        {listing?.status !== "active" && (<EyeIcon className="size-4" />)}
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      )}

      {showCredentialSubmission && (
        <CredentialSubmission listing={showCredentialSubmission} onClose={()=> setShowCredentialSubmission(null)}/>
      )}

      {showWithdrawal &&  (
        <WithdrawModel onClose={() => setShowWithdrawl(null)}/>
      )}

      {/* Footer */}
      <div className='bg-white border-t border-gray-200 p-4 text-center mt-28'>
        <p className='text-sm text-gray-500'>
          © 2026 <span className='text-indigo-600'>Social Fans</span>. All rights reserved.
        </p>
      </div>
    </div>
  )
}

export default Mylisting
