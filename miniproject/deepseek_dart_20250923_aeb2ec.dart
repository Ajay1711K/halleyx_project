import 'package:flutter/material.dart';

class AppTheme {
  static final ThemeData lightTheme = ThemeData(
    primarySwatch: Colors.blue,
    primaryColor: Color(0xFF0066CC),
    accentColor: Color(0xFF00D4AA),
    scaffoldBackgroundColor: Color(0xFFF8FAFD),
    fontFamily: 'Inter',
    
    appBarTheme: AppBarTheme(
      backgroundColor: Colors.white,
      elevation: 0,
      iconTheme: IconThemeData(color: Colors.black),
      titleTextStyle: TextStyle(
        color: Colors.black,
        fontSize: 20,
        fontWeight: FontWeight.w600,
        fontFamily: 'Inter',
      ),
    ),
    
    textTheme: TextTheme(
      headline1: TextStyle(fontSize: 32, fontWeight: FontWeight.bold, color: Colors.black),
      headline2: TextStyle(fontSize: 24, fontWeight: FontWeight.w600, color: Colors.black),
      bodyText1: TextStyle(fontSize: 16, fontWeight: FontWeight.normal, color: Colors.black87),
      bodyText2: TextStyle(fontSize: 14, fontWeight: FontWeight.normal, color: Colors.black54),
    ),
    
    cardTheme: CardTheme(
      elevation: 8,
      shadowColor: Colors.black12,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
    ),
    
    inputDecorationTheme: InputDecorationTheme(
      border: OutlineInputBorder(
        borderRadius: BorderRadius.circular(12),
        borderSide: BorderSide.none,
      ),
      filled: true,
      fillColor: Colors.grey[50],
    ),
  );

  static final ThemeData darkTheme = ThemeData.dark().copyWith(
    primaryColor: Color(0xFF0066CC),
    accentColor: Color(0xFF00D4AA),
    scaffoldBackgroundColor: Color(0xFF121212),
    cardTheme: CardTheme(
      elevation: 8,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
    ),
  );
}