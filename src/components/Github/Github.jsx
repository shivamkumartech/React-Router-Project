import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router'

function Github() {

    // const [data, setData] = useState([])
    // useEffect(() => {
    //     fetch(`https://api.github.com/users/shivamkumartech`)
    //         .then(response => response.json())
    //         .then(data => {
    //             setData(data)
    //         })
    // }, [])

    const data = useLoaderData()

    return (

        <div className="w-11/12 max-w-lg bg-orange-800 rounded-2xl shadow-xl p-6 sm:p-8 text-white font-sans mx-auto mt-10 mb-150">

            {/* Top Section: DP, Name, and Username */}
            <div className="flex items-center gap-6">
                <img
                    src={data.avatar_url}
                    alt="Profile DP"
                    className="w-24 h-24 sm:w-28 sm:h-28 bg-orange-900 rounded-full shadow-in object-cover ring-2 ring-white-500/30 "
                />
                <div className="flex flex-col">
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-wide">
                        {data.name}
                    </h2>
                    <p className="text-gray-400 text-sm sm:text-base mt-1">
                        @{data.login}
                    </p>
                </div>
            </div>

            {/* Bottom Section: Stats Container */}
            <div className="mt-8 bg-orange-900 rounded-xl flex justify-between items-center p-4 sm:px-6 py-5 text-center shadow-inner">

                {/* Repositories */}
                <div className="flex flex-col items-center w-1/3">
                    <span className="text-xs sm:text-sm text-gray-400 mb-2">Repositories</span>
                    <span className="text-2xl font-bold text-white-500">
                        {data.public_repos}
                    </span>
                </div>

                {/* Followers */}
                <div className="flex flex-col items-center w-1/3 border-x border-gray-700/50">
                    <span className="text-xs sm:text-sm text-gray-400 mb-2">Followers</span>
                    <span className="text-2xl font-bold text-white-500">
                        {data.following}
                    </span>
                </div>

                {/* Following */}
                <div className="flex flex-col items-center w-1/3">
                    <span className="text-xs sm:text-sm text-gray-400 mb-2">Following</span>
                    <span className="text-2xl font-bold text-white-500">
                        {data.followers}
                    </span>
                </div>

            </div>
        </div>

    )
}

export default Github

export const githubInfoLoader = async () => {
    const res = await fetch(`https://api.github.com/users/shivamkumartech`)
    return res.json()
}