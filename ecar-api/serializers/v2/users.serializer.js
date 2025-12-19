export function serializeUser(user) {
    return {
        id: user.id,
        username: user.username,
        email: user.email,
        profile_image: user.profile_image,
        roles: user.roles,
        address: user.address,
        created_at: user.created_at
    };
}

export function serializeUsersList(users) {
    return users.map(serializeUser);
}
