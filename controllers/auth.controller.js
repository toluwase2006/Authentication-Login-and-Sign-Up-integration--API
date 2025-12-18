const User = require('../models/auth.models')

const createUser = async (req, res) => {
    const { username, email, password } = req.body;

    try {
        const existingUser = User.findOne({ email })
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" })
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({ username, email, password: hashedPassword })
        await newUser.save();
        return res.status(202).json({ message: "User created successfully" })

    } catch (error) {
        return res.status(500).json({ message: "Something went wrong" })
    }
}

const loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = User.findOne({ email })
        if (!user) {
            return res.status(404).json({ message: "User not found" })
        }

        const isPasswordMatch = await bcrypt.compare(password, user.password)
        if (!isPasswordMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const token = jwt.sign(
            { id: user._id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );
        return res.status(200).json({ token })
    } catch (error) {
        return res.status(500).json({ message: "Something went wrong"})
    }
}

module.exports = { createUser, loginUser}