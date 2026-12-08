import React from 'react'
import { useLoaderData } from 'react-router-dom'

function Github() {
  const data = useLoaderData()

  return (
    <div className="text-center m-4 bg-gray-600 text-white p-4 text-3xl flex flex-col items-center gap-4">
      <div>Github followers: {data.followers}</div>
      <img
        src={data.avatar_url}
        alt="GitHub profile"
        width={300}
        className="rounded-full"
      />
    </div>
  )
}

export default Github

export const githubInfoLoader = async () => {
  const response = await fetch('https://api.github.com/users/princekamriya321-sys')
  return response.json()
}