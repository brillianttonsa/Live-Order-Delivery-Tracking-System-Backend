import { register, login } from "./auth.service.js";

export const registerC = async (req, res) => {
  try {
    const user = await authService.register(req.body);

    res.status(201).json({
      message: "User created successfully",
      user,
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const loginC = async (req, res) => {
  try {
    const result = await authService.login(req.body);

    res.json({
      message: "Login successful",
      ...result,
    });
  } catch (err) {
    res.status(401).json({ message: err.message });
  }
};

