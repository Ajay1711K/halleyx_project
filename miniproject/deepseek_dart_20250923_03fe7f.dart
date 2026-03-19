import 'package:flutter/material.dart';
import 'package:camera/camera.dart';

class FaceRecognitionScreen extends StatefulWidget {
  @override
  _FaceRecognitionScreenState createState() => _FaceRecognitionScreenState();
}

class _FaceRecognitionScreenState extends State<FaceRecognitionScreen> with WidgetsBindingObserver {
  CameraController? _controller;
  bool _isCameraInitialized = false;
  bool _isDetecting = false;
  List<FaceDetection> _detectedFaces = [];

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addObserver(this);
    _initializeCamera();
  }

  Future<void> _initializeCamera() async {
    if (cameras.isEmpty) return;
    
    _controller = CameraController(cameras[0], ResolutionPreset.medium);
    await _controller!.initialize();
    
    if (mounted) {
      setState(() => _isCameraInitialized = true);
      _startFaceDetection();
    }
  }

  void _startFaceDetection() {
    // Implement face detection logic here
    // This would integrate with your ML model
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('Face Recognition'),
        actions: [
          IconButton(icon: Icon(Icons.flash_on), onPressed: _toggleFlash),
        ],
      ),
      body: Column(
        children: [
          // Camera Preview
          Expanded(
            child: _buildCameraPreview(),
          ),
          
          // Detection Results
          _buildDetectionResults(),
          
          // Action Buttons
          _buildActionButtons(),
        ],
      ),
    );
  }

  Widget _buildCameraPreview() {
    if (!_isCameraInitialized) {
      return Center(child: CircularProgressIndicator());
    }
    
    return Stack(
      children: [
        CameraPreview(_controller!),
        
        // Face Detection Overlay
        CustomPaint(
          painter: FaceDetectionPainter(_detectedFaces),
          child: Container(),
        ),
        
        // Guidance
        Positioned(
          top: 20,
          left: 0,
          right: 0,
          child: Container(
            padding: EdgeInsets.all(16),
            child: Text(
              'Position your face in the frame',
              textAlign: TextAlign.center,
              style: TextStyle(color: Colors.white, fontSize: 16),
            ),
          ),
        ),
      ],
    );
  }

  Widget _buildDetectionResults() {
    return Container(
      padding: EdgeInsets.all(16),
      child: Column(
        children: [
          if (_detectedFaces.isNotEmpty)
            Text('${_detectedFaces.length} faces detected',
                style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
          SizedBox(height: 10),
          _buildConfidenceIndicator(),
        ],
      ),
    );
  }

  Widget _buildConfidenceIndicator() {
    return LinearProgressIndicator(
      value: 0.85, // Example confidence value
      backgroundColor: Colors.grey[300],
      valueColor: AlwaysStoppedAnimation<Color>(Colors.green),
    );
  }

  Widget _buildActionButtons() {
    return Padding(
      padding: EdgeInsets.all(16),
      child: Row(
        children: [
          Expanded(
            child: ElevatedButton.icon(
              onPressed: _captureFace,
              icon: Icon(Icons.camera_alt),
              label: Text('Capture Face'),
              style: ElevatedButton.styleFrom(
                padding: EdgeInsets.symmetric(vertical: 15),
              ),
            ),
          ),
          SizedBox(width: 10),
          IconButton(
            icon: Icon(Icons.switch_camera),
            onPressed: _switchCamera,
            style: IconButton.styleFrom(
              backgroundColor: Colors.grey[200],
            ),
          ),
        ],
      ),
    );
  }

  void _toggleFlash() {
    // Implement flash toggle
  }

  void _switchCamera() {
    // Implement camera switch
  }

  void _captureFace() async {
    setState(() => _isDetecting = true);
    
    // Implement face capture and recognition logic
    await Future.delayed(Duration(seconds: 2));
    
    setState(() => _isDetecting = false);
    
    // Show result dialog
    _showRecognitionResult();
  }

  void _showRecognitionResult() {
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        title: Text('Recognition Result'),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Icon(Icons.verified, color: Colors.green, size: 50),
            SizedBox(height: 10),
            Text('Attendance marked successfully!'),
            SizedBox(height: 10),
            Text('John Doe - Computer Science', style: TextStyle(fontWeight: FontWeight.bold)),
          ],
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: Text('OK'),
          ),
        ],
      ),
    );
  }

  @override
  void dispose() {
    WidgetsBinding.instance.removeObserver(this);
    _controller?.dispose();
    super.dispose();
  }
}

class FaceDetection {
  final Rect boundingBox;
  final double confidence;

  FaceDetection(this.boundingBox, this.confidence);
}

class FaceDetectionPainter extends CustomPainter {
  final List<FaceDetection> faces;

  FaceDetectionPainter(this.faces);

  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()
      ..color = Colors.green
      ..style = PaintingStyle.stroke
      ..strokeWidth = 2.0;

    for (final face in faces) {
      canvas.drawRect(face.boundingBox, paint);
    }
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => true;
}