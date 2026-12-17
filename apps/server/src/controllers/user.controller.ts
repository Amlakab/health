import { Request, Response, NextFunction } from "express";
import * as userService from "../services/user.service.js";
import { sendSuccess } from "../utils/apiResponse.js";

// ==========================================
// USERS
// ==========================================
export async function listUsers(req: Request, res: Response, next: NextFunction) {
  try { 
    // 🔥 Disable caching for users list
    res.setHeader("Cache-Control", "no-store");
    sendSuccess(res, await userService.getUsers()); 
  } catch (err) { next(err); }
}

export async function createUser(req: Request, res: Response, next: NextFunction) {
  try { sendSuccess(res, await userService.createUser(req.body), 201); } catch (err) { next(err); }
}

export async function getUser(req: Request, res: Response, next: NextFunction) {
  try { sendSuccess(res, await userService.getUserById(req.params.id as string)); } catch (err) { next(err); }
}

// ==========================================
// GROUPS
// ==========================================
export async function listGroups(req: Request, res: Response, next: NextFunction) {
  try { 
    // 🔥 THE FIX: Force the browser to NEVER cache this response
    res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
    res.setHeader("Pragma", "no-cache");
    res.setHeader("Expires", "0");
    
    const groups = await userService.getGroups();
    console.log("✅ Groups fetched from DB:", groups); // 🔥 Server-side log
    
    sendSuccess(res, groups); 
  } catch (err) { next(err); }
}

export async function createGroup(req: Request, res: Response, next: NextFunction) {
  try { 
    const group = await userService.createGroup(req.body);
    console.log("✅ Group created:", group); // 🔥 Server-side log
    sendSuccess(res, group, 201); 
  } catch (err) { next(err); }
}

export async function getGroup(req: Request, res: Response, next: NextFunction) {
  try { sendSuccess(res, await userService.getGroupById(req.params.id as string)); } catch (err) { next(err); }
}