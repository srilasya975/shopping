export interface UserProfile {
    name: string;
    email: string;
    phone: string;
    avatar: string;
    address: {
        street: string;
        city: string;
        state: string;
        zip: string;
        country: string;
    };
}

export const userProfile: UserProfile = {
    name: "Alex Johnson",
    email: "alex.johnson@example.com",
    phone: "+1 (555) 123-4567",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    address: {
        street: "123 Innovation Drive, Apt 4B",
        city: "San Francisco",
        state: "CA",
        zip: "94107",
        country: "USA"
    }
};
