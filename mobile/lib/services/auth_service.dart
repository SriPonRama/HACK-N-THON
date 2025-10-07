import 'package:flutter/foundation.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'api_service.dart';

class User {
  final String id;
  final String email;
  final String name;
  final String role;
  final String? department;
  final String? batch;
  final String? profilePicture;
  final bool verified;

  User({
    required this.id,
    required this.email,
    required this.name,
    required this.role,
    this.department,
    this.batch,
    this.profilePicture,
    required this.verified,
  });

  factory User.fromJson(Map<String, dynamic> json) {
    return User(
      id: json['id'].toString(),
      email: json['email'],
      name: json['name'],
      role: json['role'],
      department: json['department'],
      batch: json['batch'],
      profilePicture: json['profile_picture'],
      verified: json['verified'] ?? false,
    );
  }
}

class AuthService extends ChangeNotifier {
  static const _storage = FlutterSecureStorage();
  User? _user;
  bool _isLoading = false;

  User? get user => _user;
  bool get isLoading => _isLoading;
  bool get isAuthenticated => _user != null;

  Future<void> initialize() async {
    _isLoading = true;
    notifyListeners();

    try {
      final token = await _storage.read(key: 'access_token');
      if (token != null) {
        final response = await ApiService.getCurrentUser();
        if (response['success']) {
          _user = User.fromJson(response['data']);
        }
      }
    } catch (e) {
      await logout();
    }

    _isLoading = false;
    notifyListeners();
  }

  Future<Map<String, dynamic>> login(String email, String password) async {
    _isLoading = true;
    notifyListeners();

    try {
      final response = await ApiService.login(email, password);
      
      if (response['success']) {
        final data = response['data'];
        await _storage.write(key: 'access_token', value: data['access_token']);
        await _storage.write(key: 'refresh_token', value: data['refresh_token']);
        
        _user = User.fromJson(data['user']);
        _isLoading = false;
        notifyListeners();
        
        return {'success': true};
      } else {
        _isLoading = false;
        notifyListeners();
        return {'success': false, 'message': response['message']};
      }
    } catch (e) {
      _isLoading = false;
      notifyListeners();
      return {'success': false, 'message': 'Login failed. Please try again.'};
    }
  }

  Future<Map<String, dynamic>> register(Map<String, dynamic> userData) async {
    _isLoading = true;
    notifyListeners();

    try {
      final response = await ApiService.register(userData);
      
      if (response['success']) {
        final data = response['data'];
        await _storage.write(key: 'access_token', value: data['access_token']);
        await _storage.write(key: 'refresh_token', value: data['refresh_token']);
        
        _user = User.fromJson(data['user']);
        _isLoading = false;
        notifyListeners();
        
        return {'success': true};
      } else {
        _isLoading = false;
        notifyListeners();
        return {'success': false, 'message': response['message']};
      }
    } catch (e) {
      _isLoading = false;
      notifyListeners();
      return {'success': false, 'message': 'Registration failed. Please try again.'};
    }
  }

  Future<void> logout() async {
    await _storage.delete(key: 'access_token');
    await _storage.delete(key: 'refresh_token');
    _user = null;
    notifyListeners();
  }

  String getDashboardRoute() {
    switch (_user?.role) {
      case 'student':
        return '/student';
      case 'faculty':
        return '/faculty';
      case 'alumni':
        return '/alumni';
      case 'admin':
        return '/admin';
      default:
        return '/home';
    }
  }
}