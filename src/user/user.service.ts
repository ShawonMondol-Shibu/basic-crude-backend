import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {
  private users = [
    {
      id: 1,
      name: 'ksh siaan',
      email: 'kshsiaan@gmail.com',
      role: 'CLIENT',
    },
    {
      id: 2,
      name: 'sumit ghosh',
      email: 'sumitghosh@gmail.com',
      role: 'CLIENT',
    },
    {
      id: 3,
      name: 'shawon mondol shibu',
      email: 'shawonmondolshibu@gmail.com',
      role: 'ADMIN',
    },
    {
      id: 4,
      name: 'Mehedi',
      email: 'Mehedi@gmail.com',
      role: 'CLIENT',
    },
    {
      id: 5,
      name: 'tonmoy ghosh pritom',
      email: 'tonmoyghoshpritom@gmail.com',
      role: 'CLIENT',
    },
  ];

  findAll(role?: 'CLIENT' | 'ADMIN') {
    if (role) {
      return this.users.filter((user) => user.role === role);
    }
    return this.users;
  }

  findOne(id: number) {
    const user = this.users.find((user) => user.id === id);
    return user;
  }

  create(user: { name: string; email: string; role: 'CLIENT' | 'ADMIN' }) {
    const usersByHighestId = this.users.sort((a, b) => b.id - a.id);
    const newUser = {
      id: usersByHighestId[0].id + 1,
      ...user,
    };
    this.users.push(newUser);
    return newUser;
  }

  update(
    id: number,
    updatedUser: { name?: string; email?: string; role?: 'CLIENT' | 'ADMIN' },
  ) {
    this.users = this.users.filter((user) => {
      if (user.id === id) {
        return { ...user, ...updatedUser };
      }
      return user;
    });
    this.findOne(id);
  }

  delete(id: number) {
    const removedUser = this.findOne(id);
    this.users = this.users.filter((user) => user.id !== id);
    return removedUser;
  }
}
