import { prisma } from "../config/db.js";

export async function getUsers() {
  return prisma.user.findMany({
    orderBy: { createdAt: "desc" },
  });
}

export async function createUser(data: { email: string; passwordHash: string; role: any; name?: string }) {
  return prisma.user.create({ data });
}

export async function getUserById(id: string) {
  return prisma.user.findUnique({
    where: { id },
    include: {
      patient: true,
      doctor: true,
      groups: { include: { group: true } },
    },
  });
}

export async function getGroups() {
  return prisma.group.findMany({
    include: { members: true },
    orderBy: { createdAt: "desc" },
  });
}

export async function createGroup(data: { name: string }) {
  return prisma.group.create({ data });
}

export async function getGroupById(id: string) {
  return prisma.group.findUnique({
    where: { id },
    include: {
      members: { include: { user: true } },
      permissions: true,
    },
  });
}