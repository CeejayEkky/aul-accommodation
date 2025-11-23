import React, { useState, useEffect } from "react";
import {
  Building2,
  Bed,
  Users,
  Calendar,
  CreditCard,
  LogOut,
  UserCircle,
  Lock,
  Mail,
  AlertCircle,
  CheckCircle,
  Clock,
  Plus,
  Trash2,
  Search,
  Eye,
  EyeOff,
} from "lucide-react";

const AnchorAccommodationPortal = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [view, setView] = useState("login");
  const [registeredUsers, setRegisteredUsers] = useState([
    {
      email: "admin@anchor.edu.ng",
      password: "admin123",
      name: "Admin",
      role: "admin",
      studentId: "ADMIN",
      gender: "male",
      level: "Admin",
    },
  ]);
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [bookingDeadline, setBookingDeadline] = useState(
    new Date("2025-12-31T23:59:59")
  );

  // Initialize default rooms on first load
  useEffect(() => {
    const defaultRooms = [];
    let roomId = 1;

    // Peace Hostel - G-wing (Male)
    const gFloors = [0, 1, 2, 3]; // Ground, 1st, 2nd, 3rd floor
    gFloors.forEach((floor) => {
      for (let roomNum = 1; roomNum <= 16; roomNum++) {
        defaultRooms.push({
          id: `g-${floor}-${roomNum}-${roomId++}`,
          hostel: "Peace Hostel",
          wing: "G-wing",
          roomNumber: `G${floor}${String(roomNum).padStart(2, "0")}`,
          type: roomNum <= 8 ? "Double" : "Single",
          price: roomNum <= 8 ? 120000 : 150000,
          gender: "male",
          occupiedBy: null,
          available: true,
        });
      }
    });

    // Peace Hostel - F-wing (Male)
    const fFloors = [0, 1, 2, 3];
    fFloors.forEach((floor) => {
      for (let roomNum = 1; roomNum <= 16; roomNum++) {
        defaultRooms.push({
          id: `f-${floor}-${roomNum}-${roomId++}`,
          hostel: "Peace Hostel",
          wing: "F-wing",
          roomNumber: `F${floor}${String(roomNum).padStart(2, "0")}`,
          type: roomNum <= 8 ? "Double" : "Single",
          price: roomNum <= 8 ? 120000 : 150000,
          gender: "male",
          occupiedBy: null,
          available: true,
        });
      }
    });

    // Purity Hostel (Female) - Sample rooms
    for (let floor = 0; floor <= 3; floor++) {
      for (let roomNum = 1; roomNum <= 16; roomNum++) {
        defaultRooms.push({
          id: `purity-${floor}-${roomNum}-${roomId++}`,
          hostel: "Purity Hostel",
          wing: "Various",
          roomNumber: `PU${floor}${String(roomNum).padStart(2, "0")}`,
          type: roomNum <= 8 ? "Double" : "Single",
          price: roomNum <= 8 ? 120000 : 150000,
          gender: "female",
          occupiedBy: null,
          available: true,
        });
      }
    }

    // Patience Hostel (Female) - Sample rooms
    for (let floor = 0; floor <= 3; floor++) {
      for (let roomNum = 1; roomNum <= 16; roomNum++) {
        defaultRooms.push({
          id: `patience-${floor}-${roomNum}-${roomId++}`,
          hostel: "Patience Hostel",
          wing: "Various",
          roomNumber: `PA${floor}${String(roomNum).padStart(2, "0")}`,
          type: roomNum <= 8 ? "Double" : "Single",
          price: roomNum <= 8 ? 120000 : 150000,
          gender: "female",
          occupiedBy: null,
          available: true,
        });
      }
    }

    setRooms(defaultRooms);
  }, []);

  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    studentId: "",
    password: "",
    gender: "",
    level: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterHostel, setFilterHostel] = useState("all");
  const [showAddRoom, setShowAddRoom] = useState(false);
  const [newRoom, setNewRoom] = useState({
    hostel: "",
    wing: "",
    roomNumber: "",
    type: "2 bed space",
    price: "",
    gender: "",
    bedCapacity: 1,
    category: "Standard",
    amenities: [],
    description: "",
  });

  const levels = [
    "JUPEB",
    "100 Level",
    "200 Level",
    "300 Level",
    "400 Level",
    "Postgraduate",
  ];

  const hostels = {
    male: [
      { name: "Peace Hostel", wings: ["F-wing", "G-wing"] },
      { name: "Progress Hostel", wings: ["400 Level Only"], for400: true },
    ],
    female: [
      { name: "Purity Hostel", wings: ["Various"] },
      { name: "Patience Hostel", wings: ["Various"] },
      { name: "Peculiar Hostel", wings: ["400 Level Only"], for400: true },
    ],
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!loginData.email || !loginData.password) {
      setError("Please fill all fields");
      return;
    }

    const user = registeredUsers.find(
      (u) => u.email === loginData.email && u.password === loginData.password
    );

    if (user) {
      setCurrentUser(user);
      setSuccess("Login successful!");
      setTimeout(() => setSuccess(""), 3000);
      if (user.role === "admin") {
        setView("admin");
      } else {
        setView("student-browse");
      }
    } else {
      setError(
        "Invalid email or password. Please register if you do not have an account."
      );
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setError("");

    if (
      !registerData.name ||
      !registerData.email ||
      !registerData.studentId ||
      !registerData.password ||
      !registerData.gender ||
      !registerData.level
    ) {
      setError("Please fill all fields");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(registerData.email)) {
      setError("Please enter a valid email address");
      return;
    }

    if (registerData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    const emailExists = registeredUsers.find(
      (u) => u.email === registerData.email
    );
    if (emailExists) {
      setError("Email already registered. Please login instead.");
      return;
    }

    const studentIdExists = registeredUsers.find(
      (u) => u.studentId === registerData.studentId
    );
    if (studentIdExists) {
      setError("Student ID already registered.");
      return;
    }

    const newUser = {
      email: registerData.email,
      password: registerData.password,
      name: registerData.name,
      studentId: registerData.studentId,
      gender: registerData.gender,
      level: registerData.level,
      role: "student",
    };

    setRegisteredUsers([...registeredUsers, newUser]);
    setCurrentUser(newUser);
    setSuccess("Registration successful! Welcome to Anchor University.");
    setTimeout(() => setSuccess(""), 3000);
    setView("student-browse");
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setView("login");
    setLoginData({ email: "", password: "" });
  };

  const handleAddRoom = () => {
    if (
      !newRoom.hostel ||
      !newRoom.roomNumber ||
      !newRoom.price ||
      !newRoom.gender
    ) {
      alert("Please fill all required fields");
      return;
    }

    const room = {
      id: Date.now().toString(),
      hostel: newRoom.hostel,
      wing: newRoom.wing,
      roomNumber: newRoom.roomNumber,
      type: newRoom.type,
      price: parseFloat(newRoom.price),
      gender: newRoom.gender,
      occupiedBy: null,
      available: true,
    };

    setRooms([...rooms, room]);
    setNewRoom({
      hostel: "",
      wing: "",
      roomNumber: "",
      type: "Single",
      price: "",
      gender: "",
    });
    setShowAddRoom(false);
    setSuccess("Room added successfully!");
    setTimeout(() => setSuccess(""), 3000);
  };

  const handleDeleteRoom = (roomId) => {
    if (window.confirm("Are you sure you want to delete this room?")) {
      setRooms(rooms.filter((r) => r.id !== roomId));
    }
  };

  const handleBookRoom = (room) => {
    const myBookings = bookings.filter(
      (b) => b.studentEmail === currentUser.email
    );
    const hasPaidBooking = myBookings.some((b) => b.status === "paid");

    if (hasPaidBooking) {
      setError(
        "You have already paid for a room. You cannot book another room."
      );
      setTimeout(() => setError(""), 5000);
      return;
    }

    const pendingBooking = myBookings.find((b) => b.status === "pending");
    if (pendingBooking) {
      setError(
        "You already have a pending booking. Please complete payment first."
      );
      setTimeout(() => setError(""), 5000);
      return;
    }

    const newBooking = {
      id: Date.now().toString(),
      studentId: currentUser.studentId,
      studentName: currentUser.name,
      studentEmail: currentUser.email,
      level: currentUser.level,
      roomId: room.id,
      roomNumber: room.roomNumber,
      hostel: room.hostel,
      wing: room.wing,
      type: room.type,
      price: room.price,
      status: "pending",
      date: new Date().toISOString(),
    };

    setBookings([...bookings, newBooking]);
    setRooms(
      rooms.map((r) =>
        r.id === room.id
          ? { ...r, available: false, occupiedBy: currentUser.studentId }
          : r
      )
    );
    setSelectedRoom(null);
    setSuccess("Booking successful! Please proceed to payment.");
    setTimeout(() => setSuccess(""), 3000);
    setView("student-bookings");
  };

  const handlePayment = (bookingId) => {
    const booking = bookings.find((b) => b.id === bookingId);

    if (
      window.confirm(
        "Confirm payment of N" +
          booking.price.toLocaleString() +
          "? This cannot be undone."
      )
    ) {
      setBookings(
        bookings.map((b) => (b.id === bookingId ? { ...b, status: "paid" } : b))
      );
      setSuccess("Payment successful! Your room is confirmed.");
      setTimeout(() => setSuccess(""), 3000);
    }
  };

  const [timeLeft, setTimeLeft] = useState("");
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const diff = bookingDeadline - now;

      if (diff <= 0) {
        setTimeLeft("Booking Closed");
      } else {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor(
          (diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        );
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        setTimeLeft(days + "d " + hours + "h " + minutes + "m");
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [bookingDeadline]);

  // Get available rooms for student
  const getAvailableRooms = () => {
    if (!currentUser || currentUser.role === "admin") return rooms;

    return rooms.filter((room) => {
      if (room.gender !== currentUser.gender) return false;
      if (!room.available) return false;

      if (currentUser.level === "400 Level") {
        return true;
      } else {
        if (
          room.hostel === "Progress Hostel" ||
          room.hostel === "Peculiar Hostel"
        ) {
          return false;
        }
        return true;
      }
    });
  };

  const myBookings = currentUser
    ? bookings.filter((b) => b.studentEmail === currentUser.email)
    : [];
  const hasPaidBooking = myBookings.some((b) => b.status === "paid");

  // AUTH VIEW
  if (view === "login" || view === "register") {
    return (
      <div className="min-h-screen flex items-center justify-center p-4"
      style={{
    background: "linear-gradient(to bottom right, #16A34A, #1D4ED8)"
      }}
    >
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
          <div className="text-center mb-8">
            <Building2 className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-gray-800">
              Anchor University
            </h1>
            <p className="text-gray-600">Accommodation Portal</p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 flex items-center">
              <AlertCircle
                style={{
                  width: "20px",
                  height: "20px",
                  marginRight: "8px",
                  flexShrink: 0,
                }}
              />

              <span className="text-sm">{error}</span>
            </div>
          )}

          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-4 flex items-center">
              <CheckCircle
                style={{
                  width: "20px",
                  height: "20px",
                  marginRight: "8px",
                  flexShrink: 0,
                }}
              />

              <span className="text-sm">{success}</span>
            </div>
          )}

          <div className="flex mb-6 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setView("login")}
              className={`flex-1 py-2 rounded-md transition ${
                view === "login"
                  ? "bg-white shadow-md text-green-600 font-medium"
                  : "text-gray-600"
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setView("register")}
              className={`flex-1 py-2 rounded-md transition ${
                view === "register"
                  ? "bg-white shadow-md text-green-600 font-medium"
                  : "text-gray-600"
              }`}
            >
              Register
            </button>
          </div>

          {view === "login" ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    value={loginData.email}
                    onChange={(e) =>
                      setLoginData({ ...loginData, email: e.target.value })
                    }
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="your.email@anchor.edu.ng"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={loginData.password}
                    onChange={(e) =>
                      setLoginData({ ...loginData, password: e.target.value })
                    }
                    className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      setShowPassword(!showPassword);
                    }}
                    className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>
              <button
                type="submit"
                onClick={handleLogin}
                className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
              >
                Login
              </button>
              <p className="text-sm text-gray-500 text-center mt-4">
                Admin: admin@anchor.edu.ng / admin123
              </p>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value={registerData.name}
                  onChange={(e) =>
                    setRegisterData({ ...registerData, name: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Student ID
                </label>
                <input
                  type="text"
                  value={registerData.studentId}
                  onChange={(e) =>
                    setRegisterData({
                      ...registerData,
                      studentId: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="ANC/2024/001"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={registerData.email}
                  onChange={(e) =>
                    setRegisterData({ ...registerData, email: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="your.email@anchor.edu.ng"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Gender
                </label>
                <select
                  value={registerData.gender}
                  onChange={(e) =>
                    setRegisterData({ ...registerData, gender: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Level
                </label>
                <select
                  value={registerData.level}
                  onChange={(e) =>
                    setRegisterData({ ...registerData, level: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                >
                  <option value="">Select Level</option>
                  {levels.map((level) => (
                    <option key={level} value={level}>
                      {level}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type={showRegisterPassword ? "text" : "password"}
                    value={registerData.password}
                    onChange={(e) =>
                      setRegisterData({
                        ...registerData,
                        password: e.target.value,
                      })
                    }
                    className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      setShowRegisterPassword(!showRegisterPassword);
                    }}
                    className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                  >
                    {showRegisterPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>
              <button
                type="submit"
                onClick={handleRegister}
                className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
              >
                Register
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  // ADMIN DASHBOARD
  if (view === "admin") {
    const totalRooms = rooms.length;
    const totalOccupied = rooms.filter((r) => r.occupiedBy).length;
    const totalAvailable = totalRooms - totalOccupied;
    const totalRevenue = bookings
      .filter((b) => b.status === "paid")
      .reduce((sum, b) => sum + b.price, 0);

    const filteredRooms = rooms.filter(
      (room) =>
        room.roomNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        room.hostel.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow-md">
          <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <Building2 className="w-8 h-8 text-green-600" />
              <div>
                <h1 className="text-xl font-bold text-gray-800">
                  Admin Dashboard
                </h1>
                <p className="text-sm text-gray-600">{currentUser.name}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 text-red-600 hover:text-red-700"
            >
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </nav>

        <div className="max-w-7xl mx-auto px-4 py-8">
          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-4 flex items-center">
              <CheckCircle className="w-5 h-5 mr-2" />
              {success}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Total Rooms</p>
                  <p className="text-3xl font-bold text-gray-800">
                    {totalRooms}
                  </p>
                </div>
                <Building2 className="w-12 h-12 text-blue-600" />
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Occupied</p>
                  <p className="text-3xl font-bold text-gray-800">
                    {totalOccupied}
                  </p>
                </div>
                <Users className="w-12 h-12 text-green-600" />
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Available</p>
                  <p className="text-3xl font-bold text-gray-800">
                    {totalAvailable}
                  </p>
                </div>
                <Bed className="w-12 h-12 text-orange-600" />
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Revenue</p>
                  <p className="text-2xl font-bold text-gray-800">
                    ₦{totalRevenue.toLocaleString()}
                  </p>
                </div>
                <CreditCard className="w-12 h-12 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-800">
                Booking Deadline
              </h2>
              <Clock className="w-6 h-6 text-green-600" />
            </div>
            <div className="flex items-center space-x-4">
              <input
                type="datetime-local"
                value={bookingDeadline.toISOString().slice(0, 16)}
                onChange={(e) => setBookingDeadline(new Date(e.target.value))}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
              />
              <div className="bg-green-50 px-6 py-2 rounded-lg">
                <p className="text-green-600 font-bold text-lg">{timeLeft}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 mb-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-800">
                Room Management
              </h2>
              <button
                onClick={() => setShowAddRoom(!showAddRoom)}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition flex items-center space-x-2"
              >
                <Plus className="w-5 h-5" />
                <span>Add Room</span>
              </button>
            </div>

            {showAddRoom && (
              <div className="bg-gray-50 p-6 rounded-lg mb-6">
                <h3 className="font-bold text-gray-800 mb-4">Add New Room</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Gender
                    </label>
                    <select
                      value={newRoom.gender}
                      onChange={(e) =>
                        setNewRoom({
                          ...newRoom,
                          gender: e.target.value,
                          hostel: "",
                          wing: "",
                        })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    >
                      <option value="">Select Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Hostel
                    </label>
                    <select
                      value={newRoom.hostel}
                      onChange={(e) =>
                        setNewRoom({
                          ...newRoom,
                          hostel: e.target.value,
                          wing: "",
                        })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      disabled={!newRoom.gender}
                    >
                      <option value="">Select Hostel</option>
                      {newRoom.gender &&
                        hostels[newRoom.gender].map((h) => (
                          <option key={h.name} value={h.name}>
                            {h.name}
                          </option>
                        ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Wing
                    </label>
                    <select
                      value={newRoom.wing}
                      onChange={(e) =>
                        setNewRoom({ ...newRoom, wing: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      disabled={!newRoom.hostel}
                    >
                      <option value="">Select Wing</option>
                      {newRoom.hostel &&
                        newRoom.gender &&
                        hostels[newRoom.gender].find(
                          (h) => h.name === newRoom.hostel
                        ) &&
                        hostels[newRoom.gender]
                          .find((h) => h.name === newRoom.hostel)
                          .wings.map((w) => (
                            <option key={w} value={w}>
                              {w}
                            </option>
                          ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Room Number
                    </label>
                    <input
                      type="text"
                      value={newRoom.roomNumber}
                      onChange={(e) =>
                        setNewRoom({ ...newRoom, roomNumber: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      placeholder="e.g., G001, F101"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Room Type
                    </label>
                    <select
                      value={newRoom.type}
                      onChange={(e) =>
                        setNewRoom({ ...newRoom, type: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    >
                      <option value="Executive Room">Executive Room</option>
                      <option value="2 bed space">2 bed space</option>
                      <option value="4 bed space">4 bed space</option>
                      <option value="6 bed space">6 bed space</option>
                      <option value="8 bed space">8 bed space</option>
                      <option value="10 bed space">10 bed space</option>
                      <option value="12 bed space">12 bed space</option>
                      <option value="14 bed space">14 bed space</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Price (₦)
                    </label>
                    <input
                      type="number"
                      value={newRoom.price}
                      onChange={(e) =>
                        setNewRoom({ ...newRoom, price: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      placeholder="150000"
                    />
                  </div>
                </div>
                <div className="flex space-x-4">
                  <button
                    onClick={handleAddRoom}
                    className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
                  >
                    Save Room
                  </button>
                  <button
                    onClick={() => setShowAddRoom(false)}
                    className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 transition"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
                  placeholder="Search rooms..."
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Room
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Hostel
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Wing
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Type
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Gender
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Price
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredRooms.map((room) => (
                    <tr key={room.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-medium text-gray-800">
                        {room.roomNumber}
                      </td>
                      <td className="px-6 py-4 text-gray-600">{room.hostel}</td>
                      <td className="px-6 py-4 text-gray-600">
                        {room.wing || "-"}
                      </td>
                      <td className="px-6 py-4 text-gray-600">{room.type}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            room.gender === "male"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-pink-100 text-pink-700"
                          }`}
                        >
                          {room.gender}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-medium text-gray-800">
                        ₦{room.price.toLocaleString()}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            room.available
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {room.available ? "Available" : "Occupied"}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleDeleteRoom(room.id)}
                          className="text-red-600 hover:text-red-700"
                          disabled={!room.available}
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredRooms.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  No rooms found
                </div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-800">All Bookings</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Student
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Room
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Hostel
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Level
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Price
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {bookings.map((booking) => (
                    <tr key={booking.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-medium text-gray-800">
                            {booking.studentName}
                          </p>
                          <p className="text-sm text-gray-500">
                            {booking.studentId}
                          </p>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-medium text-gray-800">
                        {booking.roomNumber}
                      </td>
                      <td className="px-6 py-4 text-gray-600">
                        {booking.hostel}
                      </td>
                      <td className="px-6 py-4 text-gray-600">
                        {booking.level}
                      </td>
                      <td className="px-6 py-4 font-medium text-gray-800">
                        ₦{booking.price.toLocaleString()}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            booking.status === "paid"
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {booking.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {new Date(booking.date).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {bookings.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  No bookings yet
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // STUDENT BROWSE ROOMS
  if (view === "student-browse") {
    const availableRooms = getAvailableRooms();
    const uniqueHostels = [...new Set(availableRooms.map((r) => r.hostel))];

    const filteredRooms = availableRooms.filter((room) => {
      const matchesSearch =
        room.roomNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        room.hostel.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesHostel =
        filterHostel === "all" || room.hostel === filterHostel;
      return matchesSearch && matchesHostel;
    });

    return (
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <Building2 className="w-8 h-8 text-green-600" />
                <div>
                  <h1 className="text-xl font-bold text-gray-800">
                    Anchor University
                  </h1>
                  <p className="text-sm text-gray-600">
                    Welcome, {currentUser.name}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-sm">
                  <p className="text-gray-600">
                    Level:{" "}
                    <span className="font-medium text-gray-800">
                      {currentUser.level}
                    </span>
                  </p>
                  <p className="text-gray-600">
                    Gender:{" "}
                    <span className="font-medium text-gray-800 capitalize">
                      {currentUser.gender}
                    </span>
                  </p>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setView("student-browse")}
                    className="px-4 py-2 rounded-lg transition bg-green-600 text-white"
                  >
                    Browse Rooms
                  </button>
                  <button
                    onClick={() => setView("student-bookings")}
                    className="px-4 py-2 rounded-lg transition text-gray-600 hover:bg-gray-100"
                  >
                    My Bookings ({myBookings.length})
                  </button>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-2 text-red-600 hover:text-red-700"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </nav>

        {error && (
          <div className="max-w-7xl mx-auto px-4 mt-4">
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center">
              <AlertCircle className="w-5 h-5 mr-2" />
              {error}
            </div>
          </div>
        )}

        {success && (
          <div className="max-w-7xl mx-auto px-4 mt-4">
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg flex items-center">
              <CheckCircle className="w-5 h-5 mr-2" />
              {success}
            </div>
          </div>
        )}

        {hasPaidBooking && (
          <div className="max-w-7xl mx-auto px-4 mt-4">
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg flex items-center">
              <CheckCircle className="w-5 h-5 mr-2" />
              <span>
                You have successfully paid for your accommodation. No further
                bookings allowed.
              </span>
            </div>
          </div>
        )}

        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="bg-white rounded-xl shadow-md p-6 mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Filter Rooms
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Search
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                    placeholder="Search by room number or hostel..."
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Hostel
                </label>
                <select
                  value={filterHostel}
                  onChange={(e) => setFilterHostel(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                >
                  <option value="all">All Hostels</option>
                  {uniqueHostels.map((hostel) => (
                    <option key={hostel} value={hostel}>
                      {hostel}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRooms.map((room) => (
              <div
                key={room.id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition"
              >
                <div className="h-2 bg-green-500" />
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">
                        {room.roomNumber}
                      </h3>
                      <p className="text-sm text-gray-600">{room.hostel}</p>
                      {room.wing && (
                        <p className="text-xs text-gray-500">{room.wing}</p>
                      )}
                    </div>
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">
                      {room.type}
                    </span>
                  </div>

                  <div className="border-t pt-4 flex justify-between items-center">
                    <div>
                      <p className="text-2xl font-bold text-gray-800">
                        ₦{room.price.toLocaleString()}
                      </p>
                      <p className="text-xs text-gray-500">per semester</p>
                    </div>
                    <button
                      onClick={() => setSelectedRoom(room)}
                      disabled={hasPaidBooking}
                      className={`px-6 py-2 rounded-lg font-medium transition ${
                        hasPaidBooking
                          ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                          : "bg-green-600 text-white hover:bg-green-700"
                      }`}
                    >
                      {hasPaidBooking ? "Already Paid" : "Book Now"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredRooms.length === 0 && (
            <div className="text-center py-16">
              <Building2 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 text-lg">
                No rooms available matching your criteria
              </p>
            </div>
          )}
        </div>

        {selectedRoom && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-gray-800">
                  Confirm Booking
                </h2>
              </div>

              <div className="p-6 space-y-6">
                <div className="bg-green-50 rounded-lg p-4">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {selectedRoom.roomNumber}
                  </h3>
                  <p className="text-gray-600">
                    {selectedRoom.hostel}{" "}
                    {selectedRoom.wing && `• ${selectedRoom.wing}`}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600 mb-1">Room Type</p>
                    <p className="font-medium text-gray-800">
                      {selectedRoom.type}
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600 mb-1">Price</p>
                    <p className="font-medium text-gray-800">
                      ₦{selectedRoom.price.toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-medium text-gray-800 mb-2">
                    Student Information
                  </h4>
                  <div className="space-y-1 text-sm">
                    <p>
                      <span className="text-gray-600">Name:</span>{" "}
                      <span className="font-medium">{currentUser.name}</span>
                    </p>
                    <p>
                      <span className="text-gray-600">Student ID:</span>{" "}
                      <span className="font-medium">
                        {currentUser.studentId}
                      </span>
                    </p>
                    <p>
                      <span className="text-gray-600">Email:</span>{" "}
                      <span className="font-medium">{currentUser.email}</span>
                    </p>
                    <p>
                      <span className="text-gray-600">Level:</span>{" "}
                      <span className="font-medium">{currentUser.level}</span>
                    </p>
                  </div>
                </div>

                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="text-red-800 text-sm">
                    <strong>Important:</strong> After you pay for this room, you
                    CANNOT book another room or get a refund. Make sure this is
                    the room you want.
                  </p>
                </div>
              </div>

              <div className="p-6 border-t border-gray-200 flex space-x-4">
                <button
                  onClick={() => setSelectedRoom(null)}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleBookRoom(selectedRoom)}
                  className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition"
                >
                  Confirm Booking
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // STUDENT MY BOOKINGS
  if (view === "student-bookings") {
    return (
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <Building2 className="w-8 h-8 text-green-600" />
                <div>
                  <h1 className="text-xl font-bold text-gray-800">
                    Anchor University
                  </h1>
                  <p className="text-sm text-gray-600">
                    Welcome, {currentUser.name}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex space-x-2">
                  <button
                    onClick={() => setView("student-browse")}
                    className="px-4 py-2 rounded-lg transition text-gray-600 hover:bg-gray-100"
                  >
                    Browse Rooms
                  </button>
                  <button
                    onClick={() => setView("student-bookings")}
                    className="px-4 py-2 rounded-lg transition bg-green-600 text-white"
                  >
                    My Bookings ({myBookings.length})
                  </button>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-2 text-red-600 hover:text-red-700"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </nav>

        {success && (
          <div className="max-w-7xl mx-auto px-4 mt-4">
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg flex items-center">
              <CheckCircle className="w-5 h-5 mr-2" />
              {success}
            </div>
          </div>
        )}

        <div className="max-w-7xl mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">My Bookings</h2>

          {myBookings.length === 0 ? (
            <div className="bg-white rounded-xl shadow-md p-12 text-center">
              <Bed className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 text-lg mb-4">
                You have not made any bookings yet
              </p>
              <button
                onClick={() => setView("student-browse")}
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
              >
                Browse Available Rooms
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {myBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="bg-white rounded-xl shadow-md overflow-hidden"
                >
                  <div
                    className={`h-2 ${
                      booking.status === "paid"
                        ? "bg-green-500"
                        : "bg-yellow-500"
                    }`}
                  />
                  <div className="p-6">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-800">
                          {booking.roomNumber}
                        </h3>
                        <p className="text-gray-600">
                          {booking.hostel} {booking.wing && `• ${booking.wing}`}
                        </p>
                        <p className="text-sm text-gray-500">
                          {booking.type} Room
                        </p>
                      </div>
                      <span
                        className={`mt-2 md:mt-0 px-4 py-2 rounded-full text-sm font-medium ${
                          booking.status === "paid"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {booking.status === "paid"
                          ? "Confirmed & Paid"
                          : "Pending Payment"}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                      <div className="flex items-center text-gray-600">
                        <Calendar className="w-5 h-5 mr-2" />
                        <div>
                          <p className="text-xs text-gray-500">Booking Date</p>
                          <p className="font-medium">
                            {new Date(booking.date).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <CreditCard className="w-5 h-5 mr-2" />
                        <div>
                          <p className="text-xs text-gray-500">Amount</p>
                          <p className="font-medium">
                            ₦{booking.price.toLocaleString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <UserCircle className="w-5 h-5 mr-2" />
                        <div>
                          <p className="text-xs text-gray-500">Student ID</p>
                          <p className="font-medium">{booking.studentId}</p>
                        </div>
                      </div>
                    </div>

                    {booking.status === "pending" && (
                      <div className="border-t pt-4 flex flex-col md:flex-row gap-4">
                        <div className="flex-1 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                          <p className="text-yellow-800 text-sm font-medium mb-2">
                            Payment Required
                          </p>
                          <p className="text-yellow-700 text-sm">
                            Complete your payment to confirm this booking. After
                            payment, you cannot book another room.
                          </p>
                        </div>
                        <button
                          onClick={() => handlePayment(booking.id)}
                          className="bg-green-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-green-700 transition flex items-center justify-center space-x-2"
                        >
                          <CreditCard className="w-5 h-5" />
                          <span>Pay ₦{booking.price.toLocaleString()}</span>
                        </button>
                      </div>
                    )}

                    {booking.status === "paid" && (
                      <div className="border-t pt-4 bg-green-50 rounded-lg p-4">
                        <div className="flex items-center text-green-700">
                          <CheckCircle className="w-5 h-5 mr-2" />
                          <p className="font-medium">
                            Your room is confirmed! Check your email for further
                            instructions.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  return null;
};

export default AnchorAccommodationPortal;
