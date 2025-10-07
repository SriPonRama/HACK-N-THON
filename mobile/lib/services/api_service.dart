import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:flutter_secure_storage/flutter_secure_storage.dart';

class ApiService {
  static const String baseUrl = 'http://localhost:8000/api/v1';
  static const _storage = FlutterSecureStorage();

  static Future<Map<String, String>> _getHeaders() async {
    final token = await _storage.read(key: 'access_token');
    return {
      'Content-Type': 'application/json',
      if (token != null) 'Authorization': 'Bearer $token',
    };
  }

  static Future<Map<String, dynamic>> _handleResponse(http.Response response) async {
    final data = json.decode(response.body);
    
    if (response.statusCode >= 200 && response.statusCode < 300) {
      return {'success': true, 'data': data};
    } else {
      return {
        'success': false,
        'message': data['detail'] ?? 'An error occurred'
      };
    }
  }

  // Auth endpoints
  static Future<Map<String, dynamic>> login(String email, String password) async {
    final response = await http.post(
      Uri.parse('$baseUrl/auth/login'),
      headers: await _getHeaders(),
      body: json.encode({'email': email, 'password': password}),
    );
    return _handleResponse(response);
  }

  static Future<Map<String, dynamic>> register(Map<String, dynamic> userData) async {
    final response = await http.post(
      Uri.parse('$baseUrl/auth/register'),
      headers: await _getHeaders(),
      body: json.encode(userData),
    );
    return _handleResponse(response);
  }

  static Future<Map<String, dynamic>> getCurrentUser() async {
    final response = await http.get(
      Uri.parse('$baseUrl/auth/me'),
      headers: await _getHeaders(),
    );
    return _handleResponse(response);
  }

  // Posts endpoints
  static Future<Map<String, dynamic>> getFeed({int limit = 20, int offset = 0}) async {
    final response = await http.get(
      Uri.parse('$baseUrl/posts/feed?limit=$limit&offset=$offset'),
      headers: await _getHeaders(),
    );
    return _handleResponse(response);
  }

  static Future<Map<String, dynamic>> createPost(Map<String, dynamic> postData) async {
    final response = await http.post(
      Uri.parse('$baseUrl/posts'),
      headers: await _getHeaders(),
      body: json.encode(postData),
    );
    return _handleResponse(response);
  }

  static Future<Map<String, dynamic>> likePost(String postId) async {
    final response = await http.post(
      Uri.parse('$baseUrl/posts/$postId/like'),
      headers: await _getHeaders(),
    );
    return _handleResponse(response);
  }

  static Future<Map<String, dynamic>> addComment(String postId, String content) async {
    final response = await http.post(
      Uri.parse('$baseUrl/posts/$postId/comment'),
      headers: await _getHeaders(),
      body: json.encode({'content': content}),
    );
    return _handleResponse(response);
  }

  // Events endpoints
  static Future<Map<String, dynamic>> getEvents({
    String? eventType,
    String? query,
    int limit = 20,
    int offset = 0,
  }) async {
    String url = '$baseUrl/events?limit=$limit&offset=$offset';
    if (eventType != null) url += '&event_type=$eventType';
    if (query != null) url += '&query=$query';

    final response = await http.get(
      Uri.parse(url),
      headers: await _getHeaders(),
    );
    return _handleResponse(response);
  }

  static Future<Map<String, dynamic>> rsvpEvent(String eventId, String status) async {
    final response = await http.post(
      Uri.parse('$baseUrl/events/$eventId/rsvp'),
      headers: await _getHeaders(),
      body: json.encode({'status': status}),
    );
    return _handleResponse(response);
  }

  // Messages endpoints
  static Future<Map<String, dynamic>> getConversations() async {
    final response = await http.get(
      Uri.parse('$baseUrl/messages/conversations'),
      headers: await _getHeaders(),
    );
    return _handleResponse(response);
  }

  static Future<Map<String, dynamic>> getMessages(String conversationId, {int limit = 50}) async {
    final response = await http.get(
      Uri.parse('$baseUrl/messages/conversations/$conversationId/messages?limit=$limit'),
      headers: await _getHeaders(),
    );
    return _handleResponse(response);
  }

  static Future<Map<String, dynamic>> sendMessage(Map<String, dynamic> messageData) async {
    final response = await http.post(
      Uri.parse('$baseUrl/messages/send'),
      headers: await _getHeaders(),
      body: json.encode(messageData),
    );
    return _handleResponse(response);
  }

  // Users endpoints
  static Future<Map<String, dynamic>> searchUsers({
    String? query,
    String? role,
    String? department,
    int limit = 20,
  }) async {
    String url = '$baseUrl/users/search?limit=$limit';
    if (query != null) url += '&q=$query';
    if (role != null) url += '&role=$role';
    if (department != null) url += '&department=$department';

    final response = await http.get(
      Uri.parse(url),
      headers: await _getHeaders(),
    );
    return _handleResponse(response);
  }

  static Future<Map<String, dynamic>> getUserProfile(String userId) async {
    final response = await http.get(
      Uri.parse('$baseUrl/users/$userId'),
      headers: await _getHeaders(),
    );
    return _handleResponse(response);
  }

  // Mentorship endpoints
  static Future<Map<String, dynamic>> getMentorRecommendations() async {
    final response = await http.get(
      Uri.parse('$baseUrl/mentorship/matches'),
      headers: await _getHeaders(),
    );
    return _handleResponse(response);
  }

  static Future<Map<String, dynamic>> requestMentorship(Map<String, dynamic> requestData) async {
    final response = await http.post(
      Uri.parse('$baseUrl/mentorship/request'),
      headers: await _getHeaders(),
      body: json.encode(requestData),
    );
    return _handleResponse(response);
  }
}