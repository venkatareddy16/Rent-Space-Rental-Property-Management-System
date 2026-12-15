
package com.vcube.rentspace.service;

import com.vcube.rentspace.dto.RegisterRequest;
import com.vcube.rentspace.dto.LoginRequest;
import com.vcube.rentspace.dto.AuthResponse;

public interface UserService {

    String registerUser(RegisterRequest request);

    AuthResponse loginUser(LoginRequest request);
}
