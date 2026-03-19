import 'package:flutter/material.dart';
import 'package:flutter_animated_button/flutter_animated_button.dart';

class LoginScreen extends StatefulWidget {
  @override
  _LoginScreenState createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  final _formKey = GlobalKey<FormState>();
  final _emailController = TextEditingController();
  final _passwordController = TextEditingController();
  bool _isLoading = false;

  void _login() async {
    if (_formKey.currentState!.validate()) {
      setState(() => _isLoading = true);
      
      // Simulate login process
      await Future.delayed(Duration(seconds: 2));
      
      setState(() => _isLoading = false);
      Navigator.pushReplacementNamed(context, '/dashboard');
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Container(
        decoration: BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topCenter,
            end: Alignment.bottomCenter,
            colors: [
              Theme.of(context).primaryColor,
              Color(0xFF0066CC),
              Color(0xFF004499),
            ],
          ),
        ),
        child: SafeArea(
          child: Center(
            child: SingleChildScrollView(
              padding: EdgeInsets.all(24),
              child: Column(
                children: [
                  // Header
                  _buildHeader(),
                  SizedBox(height: 40),
                  
                  // Login Card
                  Card(
                    elevation: 16,
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(20),
                    ),
                    child: Padding(
                      padding: EdgeInsets.all(24),
                      child: Form(
                        key: _formKey,
                        child: Column(
                          children: [
                            Text(
                              'Welcome Back',
                              style: TextStyle(
                                fontSize: 24,
                                fontWeight: FontWeight.bold,
                              ),
                            ),
                            SizedBox(height: 10),
                            Text(
                              'Sign in to continue',
                              style: TextStyle(color: Colors.grey),
                            ),
                            SizedBox(height: 30),
                            
                            // Email Field
                            _buildEmailField(),
                            SizedBox(height: 20),
                            
                            // Password Field
                            _buildPasswordField(),
                            SizedBox(height: 30),
                            
                            // Login Button
                            _buildLoginButton(),
                            SizedBox(height: 20),
                            
                            // Biometric Login
                            _buildBiometricOption(),
                          ],
                        ),
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildHeader() {
    return Column(
      children: [
        Container(
          width: 100,
          height: 100,
          decoration: BoxDecoration(
            color: Colors.white,
            shape: BoxShape.circle,
            boxShadow: [
              BoxShadow(blurRadius: 10, color: Colors.black12),
            ],
          ),
          child: Icon(Icons.face_retouching_natural, size: 50, color: Theme.of(context).primaryColor),
        ),
        SizedBox(height: 20),
        Text(
          'EduFace AI',
          style: TextStyle(
            fontSize: 32,
            fontWeight: FontWeight.bold,
            color: Colors.white,
            fontFamily: 'Inter',
          ),
        ),
        SizedBox(height: 5),
        Text(
          'Intelligent Attendance System',
          style: TextStyle(color: Colors.white70),
        ),
      ],
    );
  }

  Widget _buildEmailField() {
    return TextFormField(
      controller: _emailController,
      decoration: InputDecoration(
        labelText: 'Email',
        prefixIcon: Icon(Icons.email),
        border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
      ),
      validator: (value) {
        if (value!.isEmpty) return 'Please enter email';
        if (!value.contains('@')) return 'Please enter valid email';
        return null;
      },
    );
  }

  Widget _buildPasswordField() {
    return TextFormField(
      controller: _passwordController,
      obscureText: true,
      decoration: InputDecoration(
        labelText: 'Password',
        prefixIcon: Icon(Icons.lock),
        border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
      ),
      validator: (value) {
        if (value!.isEmpty) return 'Please enter password';
        if (value.length < 6) return 'Password must be at least 6 characters';
        return null;
      },
    );
  }

  Widget _buildLoginButton() {
    return AnimatedButton(
      width: double.infinity,
      height: 50,
      text: 'SIGN IN',
      isReverse: true,
      selectedTextColor: Colors.white,
      transitionType: TransitionType.LEFT_TO_RIGHT,
      textStyle: TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
      backgroundColor: Theme.of(context).primaryColor,
      borderColor: Theme.of(context).primaryColor,
      borderRadius: 12,
      onPress: _isLoading ? null : _login,
    );
  }

  Widget _buildBiometricOption() {
    return Column(
      children: [
        Divider(),
        SizedBox(height: 10),
        Text('Or login with', style: TextStyle(color: Colors.grey)),
        SizedBox(height: 15),
        Row(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            _buildBiometricButton(Icons.fingerprint, 'Fingerprint'),
            SizedBox(width: 20),
            _buildBiometricButton(Icons.face, 'Face ID'),
          ],
        ),
      ],
    );
  }

  Widget _buildBiometricButton(IconData icon, String label) {
    return ElevatedButton.icon(
      onPressed: () {},
      icon: Icon(icon),
      label: Text(label),
      style: ElevatedButton.styleFrom(
        primary: Colors.grey[100],
        onPrimary: Colors.black87,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
      ),
    );
  }
}