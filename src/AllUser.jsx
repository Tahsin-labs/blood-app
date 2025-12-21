import React, { useEffect, useState } from 'react';
import useAxiosSecure from './AxiousSecure';

const AllUser = () => {
    const axiosSecure = useAxiosSecure();
    const [users, setUsers] = useState([]);

    useEffect(() => {
        axiosSecure.get('/users')
            .then(res => {
                setUsers(res.data);
                console.log(res.data);
            })
            .catch(err => console.error(err));
    }, [axiosSecure]);

    const handleStatusChange = (email, newStatus) => {
        axiosSecure.patch(`/update/user/status?email=${email}&status=${newStatus}`)
            .then(res => {
                console.log(res.data);
                // Update local state so UI reflects change immediately
                setUsers(prevUsers =>
                    prevUsers.map(user =>
                        user.email === email ? { ...user, status: newStatus } : user
                    )
                );
            })
            .catch(err => console.error(err));
    };

    return (
        <div className="overflow-x-auto">
            <table className="table">
                <thead>
                    <tr>
                        <th>Name/Email</th>
                        <th>Details</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map(user => (
                        <tr key={user.email}>
                            <td>
                                <div className="flex items-center gap-3">
                                    <div className="avatar">
                                        <div className="mask mask-squircle h-12 w-12">
                                            <img src={user.mainPhotoURL} alt="Avatar" />
                                        </div>
                                    </div>
                                    <div>
                                        <div className="font-bold">{user.name}</div>
                                        <div className="text-sm opacity-50">{user.email}</div>
                                    </div>
                                </div>
                            </td>
                            <td>
                                Zemlak, Daniel and Leannon
                                <br />
                                <span className="badge badge-ghost badge-sm">Desktop Support Technician</span>
                            </td>
                            <td>{user.status}</td>
                            <td>
                                {user.status === 'active' ? (
                                    <button
                                        onClick={() => handleStatusChange(user.email, 'blocked')}
                                        className="btn btn-ghost btn-xs"
                                    >
                                        Block
                                    </button>
                                ) : (
                                    <button
                                        onClick={() => handleStatusChange(user.email, 'active')}
                                        className="btn btn-ghost btn-xs"
                                    >
                                        Activate
                                    </button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default AllUser;
