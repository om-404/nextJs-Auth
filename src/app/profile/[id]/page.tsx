export default function UserProfile({params}: any) {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1>Profile</h1>
            <hr />
            <p className="text-4xl">This is a profile page 
            </p>
            <hr />
            <hr />
            <span className="p-2 rounded bg-blue-500">{params.id}</span>
        </div>
    )
}