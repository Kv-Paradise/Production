import { ChevronDown, Filter, Section, X } from 'lucide-react'
import React from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { formatNumber } from '../utils/formatDate';

const FilterSidebar = ({ showFilterPhone, setShowFilterPhone, filters, setFilters }) => {
    const currency = import.meta.env.VITE_CURRENCY || "$";
    const navigate = useNavigate()
    const [, setSearchParams] = useSearchParams()

    const onChangeSearch = (e) => {
        const value = e.target.value
        if (value) {
            setSearchParams({ search: value })
            setFilters(prev => ({ ...prev, search: value }))
        } else {
            setSearchParams({})
            navigate('/marketplace')
            setFilters(prev => ({ ...prev, search: '' }))
        }
    }
    const [expandedSections, setExpandedSections] = React.useState({
        platform: true,
        price: true,
        followers: true,
        niche: true,
        status: true,
    })

    const onfilterChange = (newFilters) => {
        setFilters(prev => ({ ...prev, ...newFilters }))
    }
    const onclearFilters = () => {
        if (filters.search) {
            navigate('/marketplace')
        }
        setFilters({
            platform: [],
            maxPrice: 100000,
            minFollowers: 0,
            maxFollowers: Infinity,
            verified: false,
            monetized: false,
            search: '',
            niche: null,
        })

    }
    const toggleSection = (section) => {
        setExpandedSections((prev) => ({
            ...prev,
            [section]: !prev[section],
        }))
    }
    const platforms = [
        { label: 'Instagram', value: 'instagram' },
        { label: 'TikTok', value: 'tiktok' },
        { label: 'YouTube', value: 'youtube' },
        { label: 'Twitter', value: 'twitter' },
    ]
    const niches = [
        { label: 'Fashion', value: 'fashion' },
        { label: 'Fitness', value: 'fitness' },
        { label: 'Technology', value: 'technology' },
        { label: 'food', value: 'Food' },
        { label: 'Travel', value: 'Travel' },
        { label: 'gaming', value: 'Gaming' },
        { label: 'Beauty', value: 'Beauty' },
        { label: 'education', value: 'Education' },
        { label: 'Finance', value: 'Finance' },
    ]

    return (
        <div className={`${showFilterPhone ? "max-sm:fixed" : "max-sm:hidden"} max-sm:inset-0 z-100 max-sm:h-screen max-sm:overflow-scroll bg-white rounded-lg shadow-sm border border-gray-200 h-fit sticky top-24 md:min-w-75`}>
            <div className='p-4 border-b border-gray-200'>
                <div className='flex items-center justify-between'>
                    <div className='flex items-center space-x-2 text-gray-700'>
                        <Filter className='size-4' />
                        <h3 className='font-semibold'>Filters</h3>
                    </div>
                    <div className='flex item-center gap-2'>
                        <X onClick={onclearFilters} className='size-6 text-gray-500 hover-gray-700 p-1 hover:bg-gray-100 rounded transition-colors cursor-pointer' />
                        <button onClick={() => setShowFilterPhone(false)} className='sm:hidden text-sm border text-gray-700 px-3 py-1 rounded'>Apply</button>
                    </div>
                </div>
            </div>
            <div className='p-4 space-x-6 sm:max-h-[calc(100vh-200px)] overflow-y-scroll no-scrollbar'>
                {/* Search Bar */}
                <div className='flex items-center justify-between '>
                    <input type='text' placeholder='Search By username, platform, niche, etc.' className='w-full text-sm px-3 py-2 border border-gray-300 rounded-md  outline-indigo-500' onChange={onChangeSearch} value={filters.search} />
                </div>
                {/* Platform Filter */}
                <div>
                    <button onClick={() => toggleSection("platform")} className='flex items-center justify-between w-full mb-3'>
                        <label className='text-sm font-medium text-gray-700'>Platform</label>
                        <ChevronDown className={`size-4 transition-transform ${expandedSections.platform ? 'rotate-180' : ''}`} />
                    </button>
                    {expandedSections.platform && (
                        <div className='flex flex-col gap-2 '>
                            {platforms.map((platform) => (
                                <label key={platform.value} className='flex items-center space-x-2 text-sm text-gray-600 cursor-pointer'>
                                    <input type="checkbox" checked={filters.platform?.includes(platform.value) || false} onChange={(e) => {
                                        const checked = e.target.checked;
                                        const current = filters.platform || [];
                                        const updated = checked ? [...current, platform.value] : current.filter(p => p !== platform.value);

                                        onfilterChange({ ...filters, platform: updated.length > 0 ? updated : [] })
                                    }} />
                                    <span>{platform.label}</span>
                                </label>
                            ))}
                        </div>
                    )}
                </div>
                {/* Price Range Filter */}
                <div>
                    <button onClick={() => toggleSection("price")} className='flex items-center justify-between w-full mb-3'>
                        <label className='text-sm font-medium text-gray-700'>Price Range</label>
                        <ChevronDown className={`size-4 transition-transform ${expandedSections.price ? 'rotate-180' : ''}`} />
                    </button>
                    {expandedSections.price && (
                        <div className='space-y-3 '>
                            <input type="range" min="0" max="100000" value={filters.maxPrice || 100000} onChange={(e) => onfilterChange({ ...filters, maxPrice: parseInt(e.target.value) })} className='w-full h-2 bg-gray-200 rounded-lg appearnce-none cursor-pointer accent-indigo-600' />
                            <div className=' flex items-center justify-between text-sm text-gray-600'>
                                <span>{currency} 0</span>
                                <span>{currency} {formatNumber(filters.maxPrice || 100000)}</span>
                            </div>
                        </div>
                    )}
                </div>
                {/* followers Range Filter */}
                <div>
                    <button onClick={() => toggleSection("followers")} className='flex items-center justify-between w-full mb-3'>
                        <label className='text-sm font-medium text-gray-700'>Followers Range</label>
                        <ChevronDown className={`size-4 transition-transform ${expandedSections.followers ? 'rotate-180' : ''}`} />
                    </button>
                    {expandedSections.followers && (
                        <select value={filters.minFollowers?.toString() || "0"} onChange={(e) => {
                            const value = e.target.value;
                            let minFollowers = 0;
                            let maxFollowers = Infinity;
                            switch (value) {
                                case "1000":
                                    minFollowers = 1000;
                                    maxFollowers = 10000;
                                    break;
                                case "10000":
                                    minFollowers = 10000;
                                    maxFollowers = 100000;
                                    break;
                                case "100000":
                                    minFollowers = 100000;
                                    maxFollowers = 1000000;
                                    break;
                                case "1000000":
                                    minFollowers = 1000000;
                                    maxFollowers = Infinity;
                                    break;
                                default:
                                    minFollowers = 0;
                                    maxFollowers = Infinity;
                            }
                            onfilterChange({ ...filters, minFollowers, maxFollowers });
                        }}
                            className='w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-700 outline-indigo-500'>
                            <option value="0">All Followers</option>
                            <option value="1000">1k - 10k</option>
                            <option value="10000">10k - 100k</option>
                            <option value="100000">100k - 1M</option>
                            <option value="1000000">1M+</option>

                        </select>
                    )}
                </div>
                {/* Niche Filter */}
                <div>
                    <button onClick={() => toggleSection("niche")} className='flex items-center justify-between w-full mb-3'>
                        <label className='text-sm font-medium text-gray-700'>Niche</label>
                        <ChevronDown className={`size-4 transition-transform ${expandedSections.niche ? 'rotate-180' : ''}`} />
                    </button>
                    {expandedSections.niche && (
                        <select value={filters.niche || ""} onChange={(e) => onfilterChange({ ...filters, niche: e.target.value || null })}
                            className='w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-700 outline-indigo-500'>
                            <option value="">All Niches</option>
                            {niches.map((niche) => (
                                <option key={niche.value} value={niche.value}>{niche.label}</option>
                            ))}

                        </select>
                    )}
                </div>
                {/* verified Filter  */}
                <div>
                    <button onClick={() => toggleSection("status")} className='flex items-center justify-between w-full mb-3'>
                        <label className='text-sm font-medium text-gray-700'>Account Status</label>
                        <ChevronDown className={`size-4 transition-transform ${expandedSections.status ? 'rotate-180' : ''}`} />
                    </button>
                    {expandedSections.status && (
                        <div className='space-y-3'>
                            <label className='flex items-center space-x-2 text-sm text-gray-600 cursor-pointer'>
                                <input type="checkbox" checked={filters.verified || false} onChange={(e) => onfilterChange({ ...filters, verified: e.target.checked })} />
                                <span className='text-sm text-gray-700'>Verified account only</span>
                            </label>
                             <label className='flex items-center space-x-2 text-sm text-gray-600 cursor-pointer'>
                                <input type="checkbox" checked={filters.monetized || false} onChange={(e) => onfilterChange({ ...filters, monetized: e.target.checked })} />
                                <span className='text-sm text-gray-700'>Monetized account only</span>
                            </label>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default FilterSidebar