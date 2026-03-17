const USER_KEY = 'mathAdventureUser';

const WORLDS = ['forest', 'ocean', 'space', 'castle', 'rainbow'];

const AppContext = {
    getUser: function() {
        const data = localStorage.getItem(USER_KEY);
        return data ? JSON.parse(data) : null;
    },
    
    saveUser: function(userObj) {
        localStorage.setItem(USER_KEY, JSON.stringify(userObj));
    },
    
    createUser: function(name, age, classLevel) {
        const newUser = {
            name, age, classLevel,
            coins: 0, stars: 0,
            avatar: 'explorer',
            progress: {
                forest: { unlocked: true, maxLevelCompleted: 0 },
                ocean: { unlocked: false, maxLevelCompleted: 0 },
                space: { unlocked: false, maxLevelCompleted: 0 },
                castle: { unlocked: false, maxLevelCompleted: 0 },
                rainbow: { unlocked: false, maxLevelCompleted: 0 }
            }
        };
        this.saveUser(newUser);
        return newUser;
    },

    updateProgress: function(world, levelCompleted) {
        let user = this.getUser();
        if(!user) return;
        
        let worldProg = user.progress[world];
        if (worldProg && levelCompleted > worldProg.maxLevelCompleted) {
            worldProg.maxLevelCompleted = levelCompleted;
        }

        // Check if we need to unlock next world
        if (worldProg.maxLevelCompleted >= 10) {
            let worldIndex = WORLDS.indexOf(world);
            if (worldIndex !== -1 && worldIndex < WORLDS.length - 1) {
                let nextWorld = WORLDS[worldIndex + 1];
                user.progress[nextWorld].unlocked = true;
            }
        }
        this.saveUser(user);
    },

    addRewards: function(coins, stars) {
        let user = this.getUser();
        if(user) {
            user.coins += coins;
            user.stars += stars;
            this.saveUser(user);
        }
    },

    logout: function() {
        localStorage.removeItem(USER_KEY);
    },

    // UI Helpers
    renderTopBar: function() {
        const user = this.getUser();
        if (!user) return '';
        
        return `
            <div class="top-bar">
                <div>
                    <span style="font-size: 1.5rem; font-weight: bold; color: var(--purple)">
                        ${user.name} (Class ${user.classLevel})
                    </span>
                </div>
                <div class="stats">
                    <div class="stat-item">
                        <span class="star-icon">⭐</span>
                        <span id="topbar-stars">${user.stars}</span>
                    </div>
                    <div class="stat-item">
                        <span class="coin-icon">🪙</span>
                        <span id="topbar-coins">${user.coins}</span>
                    </div>
                </div>
            </div>
        `;
    }
};
