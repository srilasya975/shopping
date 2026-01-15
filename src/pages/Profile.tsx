import { useState, useEffect } from 'react';
import { Package, MapPin, Mail, Phone, Edit2, ChevronRight, Clock, CheckCircle, XCircle, X, AlertTriangle, Upload, Save } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { userProfile } from '../data/user';
import { orders } from '../data/orders';
import type { Order } from '../data/orders';
import { useToast } from '../context/ToastContext';
import OrderTimeline from '../components/orders/OrderTimeline';

type ActionType = 'cancel' | 'return' | null;

const Profile = () => {
    const { user, updateUser } = useAuth();
    const { showToast } = useToast();
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
    const [actionType, setActionType] = useState<ActionType>(null);
    const [returnReason, setReturnReason] = useState('');
    const [returnImage, setReturnImage] = useState<File | null>(null);

    // Edit Profile State
    const [isEditing, setIsEditing] = useState(false);
    const [editForm, setEditForm] = useState({
        name: user?.name || userProfile.name,
        phone: user?.phone || userProfile.phone,
        address: {
            street: user?.address?.street || userProfile.address.street,
            city: user?.address?.city || userProfile.address.city,
            state: user?.address?.state || userProfile.address.state,
            zip: user?.address?.zip || userProfile.address.zip,
            country: user?.address?.country || userProfile.address.country,
        }
    });

    // Sync auth user with local form state when user changes
    useEffect(() => {
        if (user) {
            setEditForm(prev => ({
                ...prev,
                name: user.name,
                phone: user.phone || prev.phone,
                address: user.address || prev.address
            }));
        }
    }, [user]);

    const handleEditSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        updateUser({
            name: editForm.name,
            phone: editForm.phone,
            address: editForm.address
        });
        setIsEditing(false);
        showToast('Profile updated successfully', 'success');
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Delivered': return 'text-green-600 bg-green-50';
            case 'Processing': return 'text-blue-600 bg-blue-50';
            case 'Cancelled': return 'text-red-600 bg-red-50';
            default: return 'text-gray-600 bg-gray-50';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'Delivered': return <CheckCircle className="w-4 h-4" />;
            case 'Processing': return <Clock className="w-4 h-4" />;
            case 'Cancelled': return <XCircle className="w-4 h-4" />;
            default: return <Package className="w-4 h-4" />;
        }
    };

    const handleActionSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (actionType === 'cancel') {
            showToast('Order cancelled successfully', 'info');
        } else if (actionType === 'return') {
            if (!returnReason) {
                showToast('Please provide a reason', 'error');
                return;
            }
            showToast('Return request submitted successfully', 'success');
        }

        setActionType(null);
        setReturnReason('');
        setReturnImage(null);
        setSelectedOrder(null);
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-12 transition-colors duration-300">
            <div className="w-full px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">My Account</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* User Details Section */}
                    <div className="lg:col-span-1">
                        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden sticky top-24">
                            <div className="h-32 bg-gradient-to-r from-blue-500 to-purple-600"></div>
                            <div className="px-6 pb-6">
                                <div className="relative flex justify-between items-end -mt-12 mb-6">
                                    <div className="relative">
                                        <img
                                            src={userProfile.avatar}
                                            alt={userProfile.name}
                                            className="w-24 h-24 rounded-full border-4 border-white shadow-md object-cover"
                                        />
                                        <div className="absolute bottom-0 right-0 bg-green-500 w-5 h-5 rounded-full border-2 border-white"></div>
                                    </div>
                                    <button
                                        onClick={() => setIsEditing(true)}
                                        className="flex items-center gap-1.5 text-blue-600 font-medium hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors text-sm"
                                    >
                                        <Edit2 className="w-4 h-4" /> Edit
                                    </button>
                                </div>

                                <div className="mb-6">
                                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{user?.name || userProfile.name}</h2>
                                    <p className="text-gray-500 dark:text-gray-400">{user?.email || userProfile.email}</p>
                                </div>

                                <div className="space-y-4 border-t border-gray-100 dark:border-gray-800 pt-6">
                                    <div className="flex items-start gap-3 text-gray-600 dark:text-gray-400">
                                        <Phone className="w-5 h-5 mt-0.5 text-gray-400 dark:text-gray-500" />
                                        <span>{user?.phone || userProfile.phone}</span>
                                    </div>
                                    <div className="flex items-start gap-3 text-gray-600 dark:text-gray-400">
                                        <Mail className="w-5 h-5 mt-0.5 text-gray-400 dark:text-gray-500" />
                                        <span>{user?.email || userProfile.email}</span>
                                    </div>
                                    <div className="flex items-start gap-3 text-gray-600 dark:text-gray-400">
                                        <MapPin className="w-5 h-5 mt-0.5 text-gray-400 dark:text-gray-500" />
                                        <div>
                                            <p>{user?.address?.street || userProfile.address.street}</p>
                                            <p>
                                                {user?.address?.city || userProfile.address.city}, {user?.address?.state || userProfile.address.state} {user?.address?.zip || userProfile.address.zip}
                                            </p>
                                            <p>{user?.address?.country || userProfile.address.country}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Order History Section */}
                    <div className="lg:col-span-2">
                        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 p-6">
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                                <Package className="w-5 h-5 text-blue-600" /> Order History
                            </h2>

                            <div className="space-y-4">
                                {orders.map((order) => (
                                    <div
                                        key={order.id}
                                        className="border border-gray-100 dark:border-gray-800 rounded-xl p-4 sm:p-6 hover:border-blue-100 dark:hover:border-blue-900 hover:shadow-md transition-all group"
                                    >
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                                            <div>
                                                <div className="flex items-center gap-3 mb-1">
                                                    <h3 className="font-bold text-gray-900 dark:text-white">{order.id}</h3>
                                                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold flex items-center gap-1 ${getStatusColor(order.status)}`}>
                                                        {getStatusIcon(order.status)} {order.status}
                                                    </span>
                                                </div>
                                                <p className="text-sm text-gray-500">Placed on {new Date(order.date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                            </div>
                                            <div className="text-left sm:text-right">
                                                <div className="font-bold text-gray-900 dark:text-white text-lg">${order.total.toFixed(2)}</div>
                                                <div className="text-sm text-gray-500 dark:text-gray-400">{order.itemsCount} {order.itemsCount === 1 ? 'Item' : 'Items'}</div>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-end border-t border-gray-50 pt-4 mt-2">
                                            <button
                                                onClick={() => setSelectedOrder(order)}
                                                className="text-blue-600 font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all cursor-pointer"
                                            >
                                                View Order Details <ChevronRight className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Order Details Modal */}
            {selectedOrder && !actionType && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                            <h2 className="text-xl font-bold text-gray-900">Order Details - {selectedOrder.id}</h2>
                            <button onClick={() => setSelectedOrder(null)} className="text-gray-400 hover:text-gray-600">
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        <div className="p-6">
                            {/* Timeline */}
                            {(selectedOrder.status === 'Processing' || selectedOrder.status === 'Delivered') && selectedOrder.currentStep !== undefined && (
                                <div className="mb-10 px-2 sm:px-4">
                                    <h3 className="font-bold text-gray-900 mb-6">Order Status</h3>
                                    <OrderTimeline currentStep={selectedOrder.currentStep} status={selectedOrder.status} />
                                </div>
                            )}

                            {/* Items */}
                            <div className="space-y-6 mb-8">
                                {selectedOrder.items?.map((item) => (
                                    <div key={item.id} className="flex gap-4">
                                        <img src={item.image} alt={item.title} className="w-20 h-20 rounded-lg object-cover bg-gray-50" />
                                        <div className="flex-1">
                                            <h3 className="font-bold text-gray-900">{item.title}</h3>
                                            <div className="flex justify-between items-center mt-2">
                                                <p className="text-gray-500 text-sm">Qty: {item.quantity}</p>
                                                <p className="font-bold text-gray-900">${item.price.toFixed(2)}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Actions */}
                            <div className="flex gap-4 justify-end border-t border-gray-100 pt-6">
                                {selectedOrder.status === 'Processing' && (
                                    <button
                                        onClick={() => setActionType('cancel')}
                                        className="text-red-600 font-medium px-4 py-2 hover:bg-red-50 rounded-lg transition-colors border border-red-100"
                                    >
                                        Cancel Order
                                    </button>
                                )}
                                {selectedOrder.status === 'Delivered' && (
                                    <button
                                        onClick={() => setActionType('return')}
                                        className="bg-blue-600 text-white font-medium px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                                    >
                                        Return / Exchange
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Action Modals */}
            {selectedOrder && actionType && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl w-full max-w-lg">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                            <h2 className="text-xl font-bold text-gray-900">
                                {actionType === 'cancel' ? 'Cancel Order' : 'Return / Exchange'}
                            </h2>
                            <button onClick={() => setActionType(null)} className="text-gray-400 hover:text-gray-600">
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        <form onSubmit={handleActionSubmit} className="p-6">
                            {actionType === 'cancel' ? (
                                <div className="text-center py-4">
                                    <div className="bg-red-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <AlertTriangle className="w-6 h-6 text-red-600" />
                                    </div>
                                    <p className="text-gray-600 mb-6">Are you sure you want to cancel this order? This action cannot be undone.</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Reason for Return/Exchange</label>
                                        <select
                                            value={returnReason}
                                            onChange={(e) => setReturnReason(e.target.value)}
                                            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            required
                                        >
                                            <option value="">Select a reason</option>
                                            <option value="damaged">Product Damaged</option>
                                            <option value="wrong_item">Wrong Item Received</option>
                                            <option value="size_issue">Size Doesn't Fit</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Upload Image (Optional)</label>
                                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 transition-colors cursor-pointer">
                                            <input
                                                type="file"
                                                accept="image/*"
                                                className="hidden"
                                                id="image-upload"
                                                onChange={(e) => setReturnImage(e.target.files?.[0] || null)}
                                            />
                                            <label htmlFor="image-upload" className="cursor-pointer flex flex-col items-center gap-2">
                                                <Upload className="w-8 h-8 text-gray-400" />
                                                <span className="text-sm text-gray-600">
                                                    {returnImage ? returnImage.name : "Click to upload image"}
                                                </span>
                                            </label>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="flex gap-4 mt-8">
                                <button
                                    type="button"
                                    onClick={() => setActionType(null)}
                                    className="flex-1 px-4 py-2 border border-gray-200 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className={`flex-1 px-4 py-2 rounded-lg font-bold text-white transition-colors ${actionType === 'cancel' ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-600 hover:bg-blue-700'
                                        }`}
                                >
                                    {actionType === 'cancel' ? 'Confirm Cancellation' : 'Submit Request'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Edit Profile Modal */}
            {isEditing && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-gray-900 rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Edit Profile</h2>
                            <button onClick={() => setIsEditing(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        <form onSubmit={handleEditSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
                                <input
                                    type="text"
                                    value={editForm.name}
                                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                                    className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone Number</label>
                                <input
                                    type="tel"
                                    value={editForm.phone}
                                    onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                                    className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div className="border-t border-gray-100 dark:border-gray-800 pt-4">
                                <h3 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                                    <MapPin className="w-4 h-4" /> Address
                                </h3>
                                <div className="space-y-3">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Street Address</label>
                                        <input
                                            type="text"
                                            value={editForm.address.street}
                                            onChange={(e) => setEditForm({ ...editForm, address: { ...editForm.address, street: e.target.value } })}
                                            className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            required
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">City</label>
                                            <input
                                                type="text"
                                                value={editForm.address.city}
                                                onChange={(e) => setEditForm({ ...editForm, address: { ...editForm.address, city: e.target.value } })}
                                                className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">State</label>
                                            <input
                                                type="text"
                                                value={editForm.address.state}
                                                onChange={(e) => setEditForm({ ...editForm, address: { ...editForm.address, state: e.target.value } })}
                                                className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">ZIP / Postal Code</label>
                                            <input
                                                type="text"
                                                value={editForm.address.zip}
                                                onChange={(e) => setEditForm({ ...editForm, address: { ...editForm.address, zip: e.target.value } })}
                                                className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Country</label>
                                            <input
                                                type="text"
                                                value={editForm.address.country}
                                                onChange={(e) => setEditForm({ ...editForm, address: { ...editForm.address, country: e.target.value } })}
                                                className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4 flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setIsEditing(false)}
                                    className="flex-1 px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                                >
                                    <Save className="w-4 h-4" /> Save Changes
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Profile;
