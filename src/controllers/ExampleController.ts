import { Request, Response } from 'express';

export class ExampleController {
  static hello(req: Request, res: Response) {
    res.json({ message: 'Hello from controller!' });
  }
}
